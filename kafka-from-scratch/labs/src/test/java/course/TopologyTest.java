package course;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.apache.kafka.common.serialization.LongSerializer;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.apache.kafka.common.serialization.StringSerializer;
import org.apache.kafka.streams.KeyValue;
import org.apache.kafka.streams.TestInputTopic;
import org.apache.kafka.streams.TestOutputTopic;
import org.apache.kafka.streams.TopologyTestDriver;
import org.apache.kafka.streams.state.KeyValueStore;
import org.junit.jupiter.api.Test;

/** Three Streams topologies of the kit, driven record by record: no broker and no network. */
class TopologyTest {
  @Test
  void onlyPaidOrdersGoOnWithTheirAmount() {
    try (TopologyTestDriver driver =
        new TopologyTestDriver(Streaming.paidTopology(), Streaming.config("test-paid"))) {
      TestInputTopic<String, String> orders =
          driver.createInputTopic("lab24", new StringSerializer(), new StringSerializer());
      TestOutputTopic<String, String> paid =
          driver.createOutputTopic("lab24-paid", new StringDeserializer(), new StringDeserializer());

      orders.pipeInput("order-3", "PAID:150");
      orders.pipeInput("order-4", "PENDING:80");

      assertEquals(List.of(KeyValue.pair("order-3", "150")), paid.readKeyValuesToList());
      System.out.println(
          "PASS TopologyTestDriver: the paid order went on with its amount, the pending one did not");
    }
  }

  @Test
  void joinEnrichesAndAggregateTotals() {
    try (TopologyTestDriver driver =
        new TopologyTestDriver(Streaming.joinsTopology(), Streaming.config("test-joins"))) {
      TestInputTopic<String, String> customers =
          driver.createInputTopic("lab25-customers", new StringSerializer(), new StringSerializer());
      TestInputTopic<String, String> orders =
          driver.createInputTopic("lab25", new StringSerializer(), new StringSerializer());
      TestOutputTopic<String, String> enriched =
          driver.createOutputTopic(
              "lab25-enriched", new StringDeserializer(), new StringDeserializer());

      customers.pipeInput("c1", "Ana");
      orders.pipeInput("o1", "c1:100");
      orders.pipeInput("o3", "c1:200");
      orders.pipeInput("o4", "c3:70");

      assertEquals(
          List.of(KeyValue.pair("o1", "Ana ordered 100"), KeyValue.pair("o3", "Ana ordered 200")),
          enriched.readKeyValuesToList());
      System.out.println(
          "PASS TopologyTestDriver: the join enriched 2 orders and dropped the one with no customer");

      KeyValueStore<String, Long> store = driver.getKeyValueStore("spend-by-customer");
      assertEquals(300L, store.get("c1"));
      assertEquals(70L, store.get("c3"));
      System.out.println("PASS TopologyTestDriver: the store holds 300 for c1 after two orders");
    }
  }

  /**
   * The driver shows the skip. It does not show the copy in lab27-dlq: for that the lesson runs the
   * same topology on the cluster.
   */
  @Test
  void badValueIsSkippedAndTheSumGoesOn() {
    try (TopologyTestDriver driver =
        new TopologyTestDriver(Streaming.tasksTopology(), Streaming.tasksConfig(1))) {
      TestInputTopic<String, Long> readings =
          driver.createInputTopic("lab27", new StringSerializer(), new LongSerializer());
      TestInputTopic<String, String> text =
          driver.createInputTopic("lab27", new StringSerializer(), new StringSerializer());
      TestOutputTopic<String, String> sums =
          driver.createOutputTopic("lab27-sums", new StringDeserializer(), new StringDeserializer());

      readings.pipeInput("sensor-0", 10L);
      text.pipeInput("sensor-0", "not-a-number");
      readings.pipeInput("sensor-0", 40L);

      assertEquals(List.of("10", "50"), sums.readValuesToList());
      System.out.println("PASS TopologyTestDriver: a bad value was skipped and the sum went on");
    }
  }
}
