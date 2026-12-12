package course;

import static course.Kafka.BOOT;
import static course.Kafka.WAIT;
import static course.Kafka.consumerProps;
import static course.Kafka.producerProps;
import static course.Kafka.topic;

import java.nio.ByteBuffer;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.consumer.KafkaConsumer;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.TopicPartition;
import org.apache.kafka.common.errors.RecordDeserializationException;
import org.apache.kafka.common.errors.RetriableException;

/**
 * Failures on purpose (lab14): sends the producer retries and sends it refuses at once, and a
 * record the consumer cannot deserialize.
 */
final class Errors {
  private Errors() {}

  private static void check(int n) {
    if (n != 14) {
      throw new IllegalArgumentException("Use send-errors 14, poison-seed 14 or poison 14");
    }
  }

  /** Sends one record, waits for its result and prints the class of the failure and how long. */
  private static void attempt(
      String label, KafkaProducer<String, String> p, String name, String value) throws Exception {
    long start = System.nanoTime();
    try {
      p.send(new ProducerRecord<>(name, "order-1", value)).get(40, TimeUnit.SECONDS);
      System.out.println(label + " ACK");
    } catch (ExecutionException ex) {
      Throwable cause = ex.getCause();
      System.out.printf(
          "%s %s retriable=%b after_ms=%d%n  %s%n",
          label,
          cause.getClass().getSimpleName(),
          cause instanceof RetriableException,
          (System.nanoTime() - start) / 1_000_000,
          cause.getMessage());
    }
  }

  /**
   * Three sends that fail. A topic that does not exist is a transient problem: the producer keeps
   * asking for metadata until max.block.ms. A record over max.request.size never leaves the
   * client, and one over the topic's max.message.bytes is refused by the broker: retrying the same
   * bytes cannot help, so both fail at once.
   */
  static void sendErrors(int n) throws Exception {
    check(n);
    String big = "x".repeat(1_100_000);
    var props = producerProps(BOOT);
    props.put("max.block.ms", "5000");
    try (KafkaProducer<String, String> p = new KafkaProducer<>(props)) {
      attempt("MISSING-TOPIC", p, topic(n) + "-missing", "created");
      attempt("CLIENT-LIMIT", p, topic(n), big);
    }
    props.put("max.request.size", "3000000");
    try (KafkaProducer<String, String> p = new KafkaProducer<>(props)) {
      attempt("BROKER-LIMIT", p, topic(n), big);
      attempt("NORMAL", p, topic(n), "created");
    }
  }

  /** Three Integers in lab14-numbers and, third in the log, a text that is not an Integer. */
  static void poisonSeed(int n) throws Exception {
    check(n);
    var numbers = producerProps(BOOT);
    numbers.put("value.serializer", "org.apache.kafka.common.serialization.IntegerSerializer");
    // Two producers on the same topic: one writes Integers, the other one text. The broker stores
    // bytes and checks neither; only the consumer's deserializer will notice.
    try (KafkaProducer<String, Integer> good = new KafkaProducer<>(numbers);
        KafkaProducer<String, String> bad = new KafkaProducer<>(producerProps(BOOT))) {
      String name = topic(n) + "-numbers";
      for (int value : new int[] {10, 20}) {
        var m = good.send(new ProducerRecord<>(name, "r", value)).get(25, TimeUnit.SECONDS);
        System.out.printf("ACK offset=%d value=%d%n", m.offset(), value);
      }
      var m =
          bad.send(new ProducerRecord<>(name, "r", "not-a-number")).get(25, TimeUnit.SECONDS);
      System.out.printf("ACK offset=%d value=not-a-number (text, not an Integer)%n", m.offset());
      m = good.send(new ProducerRecord<>(name, "r", 40)).get(25, TimeUnit.SECONDS);
      System.out.printf("ACK offset=%d value=40%n", m.offset());
    }
  }

  private static byte[] bytes(ByteBuffer buffer) {
    if (buffer == null) {
      return null;
    }
    byte[] out = new byte[buffer.remaining()];
    buffer.duplicate().get(out);
    return out;
  }

  /**
   * Reads Integers from the first record. poll() throws RecordDeserializationException at the
   * record it cannot read and the position stays there, so the next poll() fails again: the
   * experiment shows that once, then copies the raw bytes to the dead letter topic and seeks past
   * the record.
   */
  static void poison(int n) throws Exception {
    check(n);
    var props = consumerProps(BOOT, "course-inspect", "read_uncommitted");
    props.put("value.deserializer", "org.apache.kafka.common.serialization.IntegerDeserializer");
    var raw = producerProps(BOOT);
    raw.put("key.serializer", "org.apache.kafka.common.serialization.ByteArraySerializer");
    raw.put("value.serializer", "org.apache.kafka.common.serialization.ByteArraySerializer");
    try (KafkaConsumer<String, Integer> c = new KafkaConsumer<>(props);
        KafkaProducer<byte[], byte[]> dlq = new KafkaProducer<>(raw)) {
      TopicPartition tp = new TopicPartition(topic(n) + "-numbers", 0);
      c.assign(List.of(tp));
      c.seekToBeginning(List.of(tp));
      long end = c.endOffsets(List.of(tp), WAIT).get(tp);
      int read = 0;
      int sum = 0;
      int skipped = 0;
      long failedAt = -1;
      long deadline = System.nanoTime() + Duration.ofSeconds(45).toNanos();
      while (c.position(tp) < end && System.nanoTime() < deadline) {
        try {
          for (var r : c.poll(Duration.ofMillis(500))) {
            System.out.printf("READ offset=%d value=%d%n", r.offset(), r.value());
            read++;
            sum += r.value();
          }
        } catch (RecordDeserializationException ex) {
          if (failedAt != ex.offset()) {
            failedAt = ex.offset();
            System.out.printf(
                "POISON %s offset=%d %s%n  %s%n",
                ex.topicPartition(),
                ex.offset(),
                ex.getClass().getSimpleName(),
                ex.getCause() == null ? ex.getMessage() : ex.getCause().getMessage());
            continue;
          }
          System.out.printf("STUCK offset=%d failed again on the next poll()%n", ex.offset());
          dlq.send(
                  new ProducerRecord<>(
                      topic(n) + "-dlq", bytes(ex.keyBuffer()), bytes(ex.valueBuffer())))
              .get(25, TimeUnit.SECONDS);
          c.seek(tp, ex.offset() + 1);
          skipped++;
          System.out.printf(
              "SKIPPED offset=%d copied to %s-dlq, seek(%d)%n",
              ex.offset(), topic(n), ex.offset() + 1);
        }
      }
      System.out.printf("DONE read=%d sum=%d skipped=%d%n", read, sum, skipped);
    }
  }
}
