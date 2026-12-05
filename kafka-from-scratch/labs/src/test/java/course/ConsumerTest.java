package course;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import java.util.Map;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.clients.consumer.MockConsumer;
import org.apache.kafka.common.Node;
import org.apache.kafka.common.PartitionInfo;
import org.apache.kafka.common.TopicPartition;
import org.junit.jupiter.api.Test;

/** Consuming.snapshot() against a MockConsumer: no broker and no network. */
class ConsumerTest {
  @Test
  void snapshotReadsToTheEndOffsetAndStops() throws Exception {
    MockConsumer<String, String> mock = new MockConsumer<>("earliest");
    TopicPartition tp = new TopicPartition("orders", 0);
    // What a broker would answer: the topic has one partition, with offsets 0 to 2.
    mock.updatePartitions(
        "orders", List.of(new PartitionInfo("orders", 0, null, new Node[0], new Node[0])));
    mock.updateBeginningOffsets(Map.of(tp, 0L));
    mock.updateEndOffsets(Map.of(tp, 3L));
    // Records can be added only to an assigned partition, so they arrive with the first poll().
    mock.schedulePollTask(
        () -> {
          for (long offset = 0; offset < 3; offset++) {
            mock.addRecord(new ConsumerRecord<>("orders", 0, offset, "order-" + offset, "created"));
          }
        });

    List<ConsumerRecord<String, String>> records = Consuming.snapshot(mock, "orders", false);

    assertEquals(3, records.size());
    assertEquals("order-2", records.get(2).key());
    assertEquals(3L, mock.position(tp));
    System.out.println("PASS MockConsumer: snapshot() read 3 records and stopped at the end offset");
  }
}
