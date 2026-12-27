package course;

import static course.Kafka.BOOT;
import static course.Kafka.producerProps;
import static course.Kafka.send;
import static course.Kafka.topic;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.clients.producer.RecordMetadata;

/**
 * Experiments that only write: sample data, batching, duplicates, skew and controlled timestamps.
 */
final class Producing {
  private Producing() {}

  /**
   * Fictional café orders. Topics 4, 8, 11, 30 and 34 choose each partition explicitly (six records);
   * the others let the default partitioner route three records by key.
   */
  static void seed(int n) throws Exception {
    boolean explicit = Set.of(4, 8, 11, 30, 34).contains(n);
    int count = explicit ? 6 : 3;
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      for (int i = 0; i < count; i++) {
        String key = explicit ? "order-" + (i % 3) : "order-" + (i % 2 + 1);
        String value =
            "{\"eventId\":\"E"
                + (i + 1)
                + "\",\"orderId\":\""
                + key
                + "\",\"type\":\"OrderPlaced\",\"amount\":"
                + (100 + i * 20)
                + "}";
        send(p, topic(n), explicit ? i % 3 : null, null, key, value);
      }
    }
  }

  /** One record with the key and value you type. The partitioner chooses the partition by key. */
  static void put(int n, String key, String value) throws Exception {
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      // No partition given: Murmur2 of the key bytes, modulo the partition count, chooses it.
      send(p, topic(n), null, null, key, value);
    }
  }

  /**
   * The three ways to use send(): ignore the result, wait for it with get(), or receive it in a
   * callback. Each line names the thread that learned the result; the callback runs on the
   * producer's I/O thread.
   */
  static void sendModes(int n) throws Exception {
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      // 1. Fire and forget: send() returns a Future that nobody looks at.
      p.send(new ProducerRecord<>(topic(n), "order-1", "created"));
      System.out.println("FIRE-AND-FORGET key=order-1 result ignored");

      // 2. Synchronous: get() blocks this thread until the broker answers.
      RecordMetadata m =
          p.send(new ProducerRecord<>(topic(n), "order-2", "created")).get(25, TimeUnit.SECONDS);
      System.out.printf(
          "SYNC key=order-2 partition=%d offset=%d thread=%s%n",
          m.partition(), m.offset(), Thread.currentThread().getName());

      // 3. Asynchronous: the callback runs later, with the metadata or the error.
      p.send(
          new ProducerRecord<>(topic(n), "order-3", "created"),
          (metadata, error) -> {
            if (error != null) {
              System.out.println("ASYNC key=order-3 failed: " + error);
            } else {
              System.out.printf(
                  "ASYNC key=order-3 partition=%d offset=%d thread=%s%n",
                  metadata.partition(), metadata.offset(), Thread.currentThread().getName());
            }
          });
      System.out.println("RETURNED key=order-3 send() came back without a result");
      // flush() waits until every record in the buffer has its answer.
      p.flush();
      System.out.println("FLUSHED every pending send has completed");
    }
    System.out.println("CLOSED");
  }

  /**
   * 2,000 records with the given linger and batch size; prints the producer's own batching metrics.
   */
  static void benchmark(int n, int linger, int size) throws Exception {
    var props = producerProps(BOOT);
    // linger.ms: how long a batch waits for more records; batch.size: how big it can grow.
    props.put("linger.ms", "" + linger);
    props.put("batch.size", "" + size);
    props.put("compression.type", "lz4");
    long start = System.nanoTime();
    try (KafkaProducer<String, String> p = new KafkaProducer<>(props)) {
      List<Future<RecordMetadata>> sent = new ArrayList<>();
      for (int i = 0; i < 2000; i++) {
        sent.add(p.send(new ProducerRecord<>(topic(n), "key-" + (i % 20), "x".repeat(300))));
      }
      // The time counts until the last answer arrives, not until the last send() returns.
      for (var f : sent) {
        f.get(30, TimeUnit.SECONDS);
      }
      System.out.printf("ACKNOWLEDGED 2000 elapsed_ms=%.1f%n", (System.nanoTime() - start) / 1e6);
      p.metrics()
          .forEach(
              (key, value) -> {
                if (Set.of(
                        "batch-size-avg",
                        "records-per-request-avg",
                        "record-retry-total",
                        "record-error-total")
                    .contains(key.name())) {
                  System.out.println(key.name() + "=" + value.metricValue());
                }
              });
    }
  }

  /** Two separate send calls with the same key and value: two logical records. */
  static void duplicate(int n) throws Exception {
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      // Idempotence removes the retries of one send(), not a second send() of the same fact.
      for (int i = 0; i < 2; i++) {
        send(p, topic(n), null, null, "order-42", "event-E42");
      }
    }
  }

  /** A changing table: A=10, B=20, A=30 and a tombstone for B (null value). */
  static void compactSeed(int n) throws Exception {
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      String name = topic(n);
      send(p, name, null, null, "A", "10");
      send(p, name, null, null, "B", "20");
      send(p, name, null, null, "A", "30");
      // A null value is a tombstone: compaction will remove B altogether.
      send(p, name, null, null, "B", null);
    }
  }

  /**
   * Records with chosen timestamps (t=1s, 12s, 4s, 30s, 2s) on one partition, for the windows
   * lesson.
   */
  static void windowSeed(int n) throws Exception {
    long baseTime = (System.currentTimeMillis() / 10000) * 10000;
    try (KafkaProducer<String, String> p = new KafkaProducer<>(producerProps(BOOT))) {
      for (int seconds : new int[] {1, 12, 4, 30, 2}) {
        send(p, topic(n), 0, baseTime + seconds * 1000, "A", "t=" + seconds);
        int start = seconds / 10 * 10;
        long from = baseTime + start * 1000;
        System.out.printf(
            "  t=%d s goes to the window [%d s, %d s), whose count has the key A@[%d,%d)%n",
            seconds, start, start + 10, from, from + 10000);
      }
      System.out.println("Second 0 is the timestamp " + baseTime + ".");
    }
  }
}
