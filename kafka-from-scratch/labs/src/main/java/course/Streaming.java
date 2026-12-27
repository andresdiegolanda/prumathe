package course;

import static course.Kafka.BOOT;
import static course.Kafka.base;
import static course.Kafka.producerProps;
import static course.Kafka.send;
import static course.Kafka.topic;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Map;
import java.util.Properties;
import java.util.TreeMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.header.Header;
import org.apache.kafka.common.serialization.Serdes;
import org.apache.kafka.common.utils.Bytes;
import org.apache.kafka.streams.KafkaStreams;
import org.apache.kafka.streams.StoreQueryParameters;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.StreamsConfig;
import org.apache.kafka.streams.Topology;
import org.apache.kafka.streams.errors.InvalidStateStoreException;
import org.apache.kafka.streams.errors.LogAndContinueExceptionHandler;
import org.apache.kafka.streams.errors.StreamsUncaughtExceptionHandler;
import org.apache.kafka.streams.kstream.Consumed;
import org.apache.kafka.streams.kstream.GlobalKTable;
import org.apache.kafka.streams.kstream.Grouped;
import org.apache.kafka.streams.kstream.KStream;
import org.apache.kafka.streams.kstream.Materialized;
import org.apache.kafka.streams.kstream.Produced;
import org.apache.kafka.streams.state.KeyValueStore;
import org.apache.kafka.streams.state.QueryableStoreTypes;
import org.apache.kafka.streams.state.ReadOnlyKeyValueStore;

/**
 * Kafka Streams experiments beyond a count: two functions with no memory (lab24), an aggregation and
 * a join against a global table (lab25), and tasks, threads, standby copies and a skipped bad record
 * (lab27).
 */
final class Streaming {
  private Streaming() {}

  static Properties config(String applicationId) {
    var p = base(BOOT);
    p.put(StreamsConfig.APPLICATION_ID_CONFIG, applicationId);
    p.put(StreamsConfig.PROCESSING_GUARANTEE_CONFIG, StreamsConfig.EXACTLY_ONCE_V2);
    p.put(StreamsConfig.REPLICATION_FACTOR_CONFIG, 3);
    p.put(StreamsConfig.COMMIT_INTERVAL_MS_CONFIG, 100);
    p.put("statestore.cache.max.bytes", 0);
    p.put("state.dir", "/tmp/course-streams-state");
    p.put("consumer.auto.offset.reset", "earliest");
    return p;
  }

  /** Starts the application and blocks until Ctrl+C; onTick runs every second while it lives. */
  private static void run(Topology topology, Properties p, Runnable onTick) throws Exception {
    System.out.println(topology.describe());
    KafkaStreams app = new KafkaStreams(topology, p);
    CountDownLatch stopped = new CountDownLatch(1);
    app.setStateListener((now, old) -> System.out.println("STREAMS " + old + " -> " + now));
    app.setUncaughtExceptionHandler(
        ex -> {
          ex.printStackTrace();
          stopped.countDown();
          return StreamsUncaughtExceptionHandler.StreamThreadExceptionResponse.SHUTDOWN_APPLICATION;
        });
    Runtime.getRuntime()
        .addShutdownHook(
            new Thread(
                () -> {
                  app.close(Duration.ofSeconds(10));
                  stopped.countDown();
                }));
    current = app;
    app.start();
    while (!stopped.await(1, TimeUnit.SECONDS)) {
      onTick.run();
    }
  }

  private static volatile KafkaStreams current;
  private static String last = "";

  private static void printOnChange(String line) {
    if (!line.equals(last)) {
      last = line;
      System.out.println(line);
    }
  }

  /** Runs the topology of paid orders until Ctrl+C. */
  static void paid(int n) throws Exception {
    if (n != 24) {
      throw new IllegalArgumentException("Use paid 24");
    }
    run(paidTopology(), config("course-paid-24"), () -> {});
  }

  /**
   * Two functions with no memory: filter lets only the paid orders go on, and mapValues keeps their
   * amount. Neither touches the key, so there is no repartition topic; nothing is remembered, so
   * there is no state store and no changelog.
   */
  static Topology paidTopology() {
    StreamsBuilder b = new StreamsBuilder();
    b.stream(topic(24), Consumed.with(Serdes.String(), Serdes.String()))
        .filter((orderId, value) -> value.startsWith("PAID:"))
        .mapValues(value -> value.split(":")[1])
        .to("lab24-paid", Produced.with(Serdes.String(), Serdes.String()));
    return b.build();
  }

  /**
   * Two customers, then four orders; the last order names a customer that does not exist. With
   * more: that customer gets a name and, three seconds later, a new order. A global table has no
   * time synchronization with the stream, so the pause lets the table update arrive first.
   */
  static void joinSeed(int n, boolean more) throws Exception {
    if (n != 25) {
      throw new IllegalArgumentException("Use join-seed 25 [more]");
    }
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      if (more) {
        send(p, "lab25-customers", null, null, "c3", "Caro");
        Thread.sleep(3000);
        send(p, topic(n), null, null, "o5", "c3:30");
        return;
      }
      send(p, "lab25-customers", null, null, "c1", "Ana");
      send(p, "lab25-customers", null, null, "c2", "Beto");
      send(p, topic(n), null, null, "o1", "c1:100");
      send(p, topic(n), null, null, "o2", "c2:50");
      send(p, topic(n), null, null, "o3", "c1:200");
      send(p, topic(n), null, null, "o4", "c3:70");
    }
  }

  /**
   * Orders are keyed by order ID and carry "customer:amount". One branch joins each order with the
   * customer's name from a GlobalKTable, looking it up by a key taken from the value. The other
   * groups by customer, which changes the key and adds a repartition topic, and aggregates the
   * amounts into a Long. Every second the application reads its own store: an interactive query.
   */
  static void joins(int n) throws Exception {
    if (n != 25) {
      throw new IllegalArgumentException("Use joins 25");
    }
    var p = config("course-joins-25");
    p.put("processing.exception.handler.global.enabled", true);
    run(
        joinsTopology(),
        p,
        () -> {
          try {
            ReadOnlyKeyValueStore<String, Long> store =
                current.store(
                    StoreQueryParameters.fromNameAndType(
                        "spend-by-customer", QueryableStoreTypes.keyValueStore()));
            Map<String, Long> all = new TreeMap<>();
            try (var it = store.all()) {
              it.forEachRemaining(kv -> all.put(kv.key, kv.value));
            }
            if (!all.isEmpty()) {
              printOnChange("QUERY spend-by-customer " + all);
            }
          } catch (InvalidStateStoreException ex) {
            // The store is not readable while the application starts or rebalances.
          }
        });
  }

  /** The topology of joins, apart from the running application so a test can drive it. */
  static Topology joinsTopology() {
    StreamsBuilder b = new StreamsBuilder();
    GlobalKTable<String, String> customers =
        b.globalTable(
            "lab25-customers",
            Consumed.with(Serdes.String(), Serdes.String()),
            Materialized.as("customers"));
    KStream<String, String> orders =
        b.stream(topic(25), Consumed.with(Serdes.String(), Serdes.String()));
    orders
        .join(
            customers,
            (orderId, value) -> value.split(":")[0],
            (value, name) -> name + " ordered " + value.split(":")[1])
        .to("lab25-enriched", Produced.with(Serdes.String(), Serdes.String()));
    orders
        .groupBy(
            (orderId, value) -> value.split(":")[0],
            Grouped.with("by-customer", Serdes.String(), Serdes.String()))
        .aggregate(
            () -> 0L,
            (customer, value, total) -> total + Long.parseLong(value.split(":")[1]),
            Materialized.<String, Long, KeyValueStore<Bytes, byte[]>>as("spend-by-customer")
                .withKeySerde(Serdes.String())
                .withValueSerde(Serdes.Long()))
        .toStream()
        .mapValues(total -> String.valueOf(total))
        .to("lab25-totals", Produced.with(Serdes.String(), Serdes.String()));
    return b.build();
  }

  /** Six records with Long values, two per partition, for the tasks experiment. */
  static void taskSeed(int n) throws Exception {
    if (n != 27) {
      throw new IllegalArgumentException("Use task-seed 27");
    }
    var props = producerProps(BOOT);
    // The values are numbers, so the value serializer writes Longs, not text.
    props.put("value.serializer", "org.apache.kafka.common.serialization.LongSerializer");
    try (KafkaProducer<String, Long> p = new KafkaProducer<>(props)) {
      // The partition is given explicitly (i % 3): two records land in each of the three.
      for (int i = 0; i < 6; i++) {
        var m =
            p.send(new ProducerRecord<>(topic(n), i % 3, "sensor-" + (i % 3), 10L * (i + 1)))
                .get(25, TimeUnit.SECONDS);
        System.out.printf(
            "ACK topic=%s partition=%d offset=%d key=sensor-%d%n",
            m.topic(), m.partition(), m.offset(), i % 3);
      }
    }
  }

  /**
   * A sum per key over a three-partition topic: three tasks, shared by the given number of stream
   * threads, with one standby copy of each store when another instance runs. Values must be Long;
   * a record that is not is skipped and copied to lab27-dlq by the built-in handler.
   */
  static void tasks(int n, int threads) throws Exception {
    if (n != 27) {
      throw new IllegalArgumentException("Use tasks 27 THREADS");
    }
    run(
        tasksTopology(),
        tasksConfig(threads),
        () ->
            printOnChange(
                current.metadataForLocalThreads().stream()
                    .map(
                        t ->
                            "THREAD "
                                + t.threadName().replaceAll("^.*-StreamThread-", "StreamThread-")
                                + " active="
                                + t.activeTasks().stream()
                                    .map(x -> x.taskId().toString())
                                    .sorted()
                                    .toList()
                                + " standby="
                                + t.standbyTasks().stream()
                                    .map(x -> x.taskId().toString())
                                    .sorted()
                                    .toList())
                    .sorted()
                    .collect(Collectors.joining("\n"))));
  }

  /** The topology of tasks, apart from the running application so a test can drive it. */
  static Topology tasksTopology() {
    StreamsBuilder b = new StreamsBuilder();
    b.stream(topic(27), Consumed.with(Serdes.String(), Serdes.Long()))
        .groupByKey()
        .reduce(
            Long::sum,
            Materialized.<String, Long, KeyValueStore<Bytes, byte[]>>as("sum-by-sensor")
                .withKeySerde(Serdes.String())
                .withValueSerde(Serdes.Long()))
        .toStream()
        .mapValues(total -> String.valueOf(total))
        .to("lab27-sums", Produced.with(Serdes.String(), Serdes.String()));
    return b.build();
  }

  /** Threads, one standby copy, and a handler that skips a bad value into lab27-dlq. */
  static Properties tasksConfig(int threads) {
    var p = config("course-tasks-27");
    p.put(StreamsConfig.NUM_STREAM_THREADS_CONFIG, threads);
    p.put(StreamsConfig.NUM_STANDBY_REPLICAS_CONFIG, 1);
    p.put(
        StreamsConfig.DESERIALIZATION_EXCEPTION_HANDLER_CLASS_CONFIG,
        LogAndContinueExceptionHandler.class.getName());
    p.put("errors.dead.letter.queue.topic.name", "lab27-dlq");
    return p;
  }

  /**
   * The records a lesson skipped into its dead letter topic, labN-dlq, with what the handler wrote
   * in the headers about the failure. Messages and stack traces are left out to keep one line.
   */
  static void dlq(int n) throws Exception {
    var records = Consuming.read(topic(n) + "-dlq", "read_committed");
    for (var r : records) {
      StringBuilder why = new StringBuilder();
      for (Header h : r.headers()) {
        if (h.key().contains(".errors.")
            && !h.key().endsWith("message")
            && !h.key().endsWith("stacktrace")) {
          why.append(' ')
              .append(h.key())
              .append('=')
              .append(h.value() == null ? "<null>" : new String(h.value(), StandardCharsets.UTF_8));
        }
      }
      System.out.println("DLQ key=" + r.key() + " value=" + r.value() + why);
    }
    System.out.println("RECORDS " + records.size());
  }
}
