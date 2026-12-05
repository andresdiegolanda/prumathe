package course;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.nio.charset.StandardCharsets;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.producer.MockProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.errors.TimeoutException;
import org.apache.kafka.common.serialization.StringSerializer;
import org.junit.jupiter.api.Test;

/** Kafka.send() against a MockProducer: no broker and no network. */
class ProducerTest {
  @Test
  void sendStoresOneRecordWithKeyAndHeaders() throws Exception {
    // autoComplete=true: every send succeeds at once, as if a broker had answered.
    MockProducer<String, String> mock =
        new MockProducer<>(true, null, new StringSerializer(), new StringSerializer());

    Kafka.send(mock, "orders", null, null, "order-1", "created");

    assertEquals(1, mock.history().size());
    ProducerRecord<String, String> sent = mock.history().get(0);
    assertEquals("orders", sent.topic());
    assertEquals("order-1", sent.key());
    assertEquals("created", sent.value());
    assertEquals(
        "OrderPlaced",
        new String(sent.headers().lastHeader("event-type").value(), StandardCharsets.UTF_8));
    System.out.println("PASS MockProducer: send() stored one record with its key and headers");
  }

  @Test
  void failedSendReachesTheCaller() throws Exception {
    // autoComplete=false: the test decides when and how each send ends.
    MockProducer<String, String> mock =
        new MockProducer<>(false, null, new StringSerializer(), new StringSerializer());
    // Plays the broker: waits for the pending send and fails it.
    CompletableFuture<Void> broker =
        CompletableFuture.runAsync(
            () -> {
              while (!mock.errorNext(new TimeoutException("simulated"))) {
                Thread.onSpinWait();
              }
            });

    ExecutionException failure =
        assertThrows(
            ExecutionException.class,
            () -> Kafka.send(mock, "orders", null, null, "order-1", "created"));

    assertInstanceOf(TimeoutException.class, failure.getCause());
    broker.get(10, TimeUnit.SECONDS);
    System.out.println("PASS MockProducer: a send failed with errorNext() reached the caller");
  }
}
