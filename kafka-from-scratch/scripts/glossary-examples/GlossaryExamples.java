import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.function.Consumer;
import org.apache.kafka.common.serialization.Serde;
import org.apache.kafka.common.serialization.Serdes;
import org.apache.kafka.common.serialization.StringSerializer;
import org.apache.kafka.streams.KeyValue;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.TopologyTestDriver;
import org.apache.kafka.streams.kstream.*;
import org.apache.kafka.streams.kstream.Suppressed.BufferConfig;

/**
 * The example of use of each function of Kafka Streams in the glossary. Each one runs here, on a real topology and
 * with no broker, and what it gives is what the card shows. The code of the card is the text between the marks
 * "// [id" and "// ]" of this file. To run them all and write assets/glossary-code.js again, in this folder:
 *
 *   mvn -q compile exec:java -Dexec.mainClass=GlossaryExamples
 */
public class GlossaryExamples {
  /** An order of the café: who made it, and how much it was. */
  record Order(String customer, int total) {
    public String toString() { return "{" + customer + ", " + total + "}"; }
  }

  static final Serde<String> TEXT = Serdes.String();
  static final Serde<Integer> NUMBER = Serdes.Integer();
  static final Serde<Order> ORDER = Serdes.serdeFrom(
      (topic, o) -> o == null ? null : (o.customer() + "," + o.total()).getBytes(StandardCharsets.UTF_8),
      (topic, b) -> { if (b == null) return null; String[] p = new String(b, StandardCharsets.UTF_8).split(","); return new Order(p[0], Integer.parseInt(p[1])); });

  /** What goes in, what comes out, and the topology between them. */
  static final class Run {
    final StreamsBuilder builder = new StreamsBuilder();
    final List<String[]> in = new ArrayList<>();
    final List<String> out = new ArrayList<>();
    final Map<String, String> table = new LinkedHashMap<>();
    boolean asTable;

    /** A record of the input, with its hour when the hour matters. */
    Run in(String topic, String key, String value, String hour) {
      in.add(new String[] {topic, key, value, hour});
      return this;
    }
    /** The input as the card shows it: with its topic when there is more than one, and with its hour when it matters. */
    List<String> shown() {
      boolean several = in.stream().map(x -> x[0]).distinct().count() > 1;
      return in.stream().map(x -> (several ? x[0] + "  " : "") + (x[3].isEmpty() ? "" : x[3] + "  ") + "(" + x[1] + ", " + (x[0].equals("orders") ? "{" + x[2].replace(",", ", ") + "}" : x[2]) + ")").toList();
    }
    Run in(String topic, String key, String value) { return in(topic, key, value, ""); }
    Run orders() { return in("orders", "o1", "ana,20").in("orders", "o2", "luis,80"); }

    KStream<String, Order> orderStream() { return builder.stream("orders", Consumed.with(TEXT, ORDER)); }
    KStream<String, String> texts(String topic) { return builder.stream(topic, Consumed.with(TEXT, TEXT)); }
    KStream<String, Integer> amounts() { return texts("amounts").mapValues(v -> Integer.parseInt(v)); }

    <K, V> void shows(KStream<K, V> stream) { shows(stream, ""); }
    <K, V> void shows(KStream<K, V> stream, String to) { stream.foreach((k, v) -> out.add((to.isEmpty() ? "" : to + "  ") + "(" + key(k) + ", " + v + ")")); }
    <K, V> void changes(KTable<K, V> t) { shows(t.toStream()); }
    <K, V> void content(KTable<K, V> t) { asTable = true; t.toStream().foreach((k, v) -> table.put(key(k), String.valueOf(v))); }

    static String key(Object k) {
      if (k instanceof Windowed<?> w) return w.key() + " at " + w.window().startTime().toString().substring(11, 16);
      return String.valueOf(k);
    }
  }

  static final Map<String, Consumer<Run>> ALL = new LinkedHashMap<>();

  static {
    ALL.put("fn-stream", r -> {
      r.orders();
      var builder = new Object() { KStream<String, Order> stream(String t) { return r.builder.stream(t, Consumed.with(TEXT, ORDER)); } };
      // [fn-stream
      KStream<String, Order> orders =
          builder.stream("orders");
      // ]
      r.shows(orders);
    });
    ALL.put("fn-table", r -> {
      r.in("customers", "c1", "Ana").in("customers", "c2", "Luis").in("customers", "c1", "Ana María");
      var builder = new Object() { KTable<String, String> table(String t) { return r.builder.table(t, Consumed.with(TEXT, TEXT)); } };
      // [fn-table
      KTable<String, String> customers =
          builder.table("customers");
      // ]
      r.content(customers);
    });
    ALL.put("fn-global-table", r -> {
      r.in("countries", "UY", "Uruguay").in("visits", "ana", "UY");
      var builder = new Object() { GlobalKTable<String, String> globalTable(String t) { return r.builder.globalTable(t, Consumed.with(TEXT, TEXT)); } };
      KStream<String, String> visits = r.texts("visits");
      // [fn-global-table
      GlobalKTable<String, String> countries =
          builder.globalTable("countries");

      var named = visits.join(countries,
          (user, code) -> code,
          (code, name) -> name);
      // ]
      r.shows(named);
    });
    ALL.put("fn-filter", r -> {
      r.orders();
      var orders = r.orderStream();
      var big =
          // [fn-filter
          orders.filter((id, order) ->
              order.total() > 50)
          // ]
          ;
      r.shows(big);
    });
    ALL.put("fn-map", r -> {
      r.orders();
      var orders = r.orderStream();
      var x =
          // [fn-map
          orders.map((id, order) ->
              KeyValue.pair(
                  order.customer(), order.total()))
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-map-values", r -> {
      r.orders();
      var orders = r.orderStream();
      var x =
          // [fn-map-values
          orders.mapValues(order -> order.total())
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-flat-map", r -> {
      r.in("dishes", "o1", "soup, bread").in("dishes", "o2", "tea");
      var dishes = r.texts("dishes");
      var x =
          // [fn-flat-map
          dishes.flatMap((id, list) ->
              Arrays.stream(list.split(", "))
                .map(d -> KeyValue.pair(d, id))
                .toList())
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-select-key", r -> {
      r.orders();
      var orders = r.orderStream();
      var x =
          // [fn-select-key
          orders.selectKey((id, order) ->
              order.customer())
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-peek", r -> {
      r.orders();
      var orders = r.orderStream();
      var log = new Object() { void info(String text, String id) { r.out.add("log: " + text.replace("{}", id)); } };
      var x =
          // [fn-peek
          orders.peek((id, order) ->
              log.info("read {}", id))
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-foreach", r -> {
      r.orders();
      var orders = r.orderStream();
      var log = new Object() { void info(String text, String id) { r.out.add("log: " + text.replace("{}", id)); } };
      // [fn-foreach
      orders.foreach((id, order) ->
          log.info("read {}", id));
      // ]
    });
    ALL.put("fn-merge", r -> {
      r.in("web", "o1", "web").in("phone", "o2", "phone");
      var web = r.texts("web");
      var phone = r.texts("phone");
      var x =
          // [fn-merge
          web.merge(phone)
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-split", r -> {
      r.orders();
      var orders = r.orderStream();
      // [fn-split
      var parts = orders.split(Named.as("to-"))
          .branch(
              (id, order) -> order.total() > 50,
              Branched.as("big"))
          .defaultBranch(Branched.as("small"));
      // ]
      r.shows(parts.get("to-big"), "to-big");
      r.shows(parts.get("to-small"), "to-small");
    });
    ALL.put("fn-repartition", r -> {
      r.orders();
      var orders = r.orderStream().selectKey((id, order) -> order.customer());
      var x =
          // [fn-repartition
          orders.repartition(Repartitioned
              .<String, Order>as("by-customer")
              .withNumberOfPartitions(6))
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-group-by-key", r -> {
      r.in("clicks", "ana", "home").in("clicks", "ana", "menu").in("clicks", "luis", "home");
      var clicks = r.texts("clicks");
      var x =
          // [fn-group-by-key
          clicks.groupByKey()
              .count()
          // ]
          ;
      r.changes(x);
    });
    ALL.put("fn-group-by", r -> {
      r.orders().in("orders", "o3", "ana,50");
      var orders = r.orderStream();
      var x =
          // [fn-group-by
          orders.groupBy((id, order) ->
                  order.customer())
              .count()
          // ]
          ;
      r.changes(x);
    });
    ALL.put("fn-count", r -> {
      r.in("clicks", "ana", "home").in("clicks", "luis", "home").in("clicks", "ana", "menu");
      var clicks = r.texts("clicks");
      // [fn-count
      KTable<String, Long> perUser =
          clicks.groupByKey().count();
      // ]
      r.content(perUser);
    });
    ALL.put("reduce", r -> {
      r.in("amounts", "ana", "20").in("amounts", "ana", "50");
      var amounts = r.amounts();
      var x =
          // [reduce
          amounts.groupByKey(Grouped.with(
                  Serdes.String(), Serdes.Integer()))
              .reduce((sum, n) -> sum + n)
          // ]
          ;
      r.changes(x);
    });
    ALL.put("aggregate", r -> {
      r.orders().in("orders", "o3", "ana,50");
      var byCustomer = r.orderStream().groupBy((id, order) -> order.customer(), Grouped.with(TEXT, ORDER));
      var x =
          // [aggregate
          byCustomer.aggregate(
              () -> 0,
              (customer, order, sum) ->
                  sum + order.total(),
              Materialized.with(
                  Serdes.String(), Serdes.Integer()))
          // ]
          ;
      r.changes(x);
    });
    ALL.put("fn-windowed-by", r -> {
      r.in("clicks", "ana", "home", "10:05").in("clicks", "ana", "menu", "10:40").in("clicks", "ana", "home", "11:10");
      var clicks = r.texts("clicks");
      var x =
          // [fn-windowed-by
          clicks.groupByKey()
              .windowedBy(TimeWindows
                  .ofSizeWithNoGrace(
                      Duration.ofHours(1)))
              .count()
          // ]
          ;
      r.changes(x);
    });
    ALL.put("fn-suppress", r -> {
      r.in("clicks", "ana", "home", "10:05").in("clicks", "ana", "menu", "10:40").in("clicks", "ana", "home", "11:10");
      var perHour = r.texts("clicks").groupByKey().windowedBy(TimeWindows.ofSizeWithNoGrace(Duration.ofHours(1))).count(Materialized.with(TEXT, Serdes.Long()));
      var x =
          // [fn-suppress
          perHour.suppress(
              Suppressed.untilWindowCloses(
                  BufferConfig.unbounded()))
          // ]
          ;
      r.changes(x);
    });
    ALL.put("join", r -> {
      r.in("customers", "c1", "Ana").in("carts", "c1", "soup").in("carts", "c9", "tea");
      KTable<String, String> customers = r.builder.table("customers", Consumed.with(TEXT, TEXT));
      var carts = r.texts("carts");
      var x =
          // [join
          carts.join(customers,
              (cart, name) -> name + ": " + cart)
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-left-join", r -> {
      r.in("customers", "c1", "Ana").in("carts", "c1", "soup").in("carts", "c9", "tea");
      KTable<String, String> customers = r.builder.table("customers", Consumed.with(TEXT, TEXT));
      var carts = r.texts("carts");
      var x =
          // [fn-left-join
          carts.leftJoin(customers,
              (cart, name) -> name + ": " + cart)
          // ]
          ;
      r.shows(x);
    });
    ALL.put("fn-to-stream", r -> {
      r.in("clicks", "ana", "home").in("clicks", "ana", "menu");
      var perUser = r.texts("clicks").groupByKey().count();
      // [fn-to-stream
      KStream<String, Long> changes =
          perUser.toStream();
      // ]
      r.shows(changes);
    });
    ALL.put("fn-to-table", r -> {
      r.in("prices", "soup", "8").in("prices", "tea", "3").in("prices", "soup", "9");
      var prices = r.texts("prices");
      // [fn-to-table
      KTable<String, String> current =
          prices.toTable();
      // ]
      r.content(current);
    });
    ALL.put("fn-to", r -> {
      r.orders();
      var orders = r.orderStream();
      // [fn-to
      orders.filter((id, order) ->
              order.total() > 50)
          .to("big-orders");
      // ]
      r.shows(r.builder.stream("big-orders", Consumed.with(TEXT, ORDER)), "big-orders");
    });
  }

  static String json(String s) { return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + "\""; }
  static String list(List<String> l) { return "[" + String.join(", ", l.stream().map(GlossaryExamples::json).toList()) + "]"; }

  /** The lines between the two marks of an example, with no indent. */
  static String code(List<String> source, String id) {
    int from = -1, to = -1;
    for (int i = 0; i < source.size(); i++) {
      if (source.get(i).strip().equals("// [" + id)) from = i + 1;
      else if (from >= 0 && source.get(i).strip().equals("// ]")) { to = i; break; }
    }
    if (from < 0 || to < 0) throw new IllegalStateException("no code for " + id);
    List<String> lines = source.subList(from, to);
    int indent = lines.stream().filter(l -> !l.isBlank()).mapToInt(l -> l.length() - l.stripLeading().length()).min().orElse(0);
    return String.join("\n", lines.stream().map(l -> l.isBlank() ? "" : l.substring(indent)).toList());
  }

  public static void main(String[] args) throws Exception {
    List<String> source = Files.readAllLines(Path.of("GlossaryExamples.java"));
    List<String> cards = new ArrayList<>();
    for (var e : ALL.entrySet()) {
      Run r = new Run();
      e.getValue().accept(r);
      Properties p = new Properties();
      p.put("application.id", "example-" + e.getKey());
      p.put("bootstrap.servers", "none:1");
      p.put("default.key.serde", Serdes.StringSerde.class);
      p.put("default.value.serde", e.getKey().startsWith("fn-group-by") && !e.getKey().endsWith("key") || e.getKey().equals("fn-repartition") ? OrderSerde.class : Serdes.StringSerde.class);
      p.put("state.dir", Files.createTempDirectory("glossary").toString());
      try (var driver = new TopologyTestDriver(r.builder.build(), p)) {
        Instant start = Instant.parse("2027-01-01T10:00:00Z");
        int i = 0;
        for (String[] x : r.in) {
          Instant at = x[3].isEmpty() ? start.plusSeconds(i++) : Instant.parse("2027-01-01T" + x[3] + ":00Z");
          driver.createInputTopic(x[0], new StringSerializer(), new StringSerializer()).pipeInput(x[1], x[2], at);
        }
      }
      List<String> out = r.asTable ? r.table.entrySet().stream().map(x -> x.getKey() + " = " + x.getValue()).toList() : r.out;
      cards.add("  " + json(e.getKey()) + ": {\n    \"code\": " + json(code(source, e.getKey())) + ",\n    \"in\": " + list(r.shown()) + ",\n    " + (r.asTable ? "\"table\": " : "\"out\": ") + list(out) + "\n  }");
      System.out.println(e.getKey() + "\n   " + r.shown() + "\n   " + (r.asTable ? "table " : "-> ") + out);
    }
    Files.writeString(Path.of("../../assets/glossary-code.js"),
        "/* Written by scripts/glossary-examples/GlossaryExamples.java, which runs each example: do not edit. */\nwindow.KAFKA_GLOSSARY_CODE = {\n" + String.join(",\n", cards) + "\n};\n");
  }

  public static class OrderSerde implements Serde<Order> {
    public org.apache.kafka.common.serialization.Serializer<Order> serializer() { return ORDER.serializer(); }
    public org.apache.kafka.common.serialization.Deserializer<Order> deserializer() { return ORDER.deserializer(); }
  }
}
