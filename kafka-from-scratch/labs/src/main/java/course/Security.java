package course;

import static course.Kafka.WAIT;
import static course.Kafka.base;
import static course.Kafka.consumerProps;
import static course.Kafka.ensure;
import static course.Kafka.print;
import static course.Kafka.producerProps;
import static course.Kafka.send;

import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.admin.Admin;
import org.apache.kafka.clients.consumer.KafkaConsumer;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.common.acl.AccessControlEntry;
import org.apache.kafka.common.acl.AclBinding;
import org.apache.kafka.common.acl.AclOperation;
import org.apache.kafka.common.acl.AclPermissionType;
import org.apache.kafka.common.resource.PatternType;
import org.apache.kafka.common.resource.ResourcePattern;
import org.apache.kafka.common.resource.ResourceType;

/**
 * The ACL sandbox: SASL/PLAIN identities with public demo passwords on the isolated secure broker.
 */
final class Security {
  private static final String TOPIC = "lab28-secured";
  private static final String GROUP = "lab28-kitchen";

  private Security() {}

  static Properties secured(String user) {
    var p = base("secure:9092");
    p.put("security.protocol", "SASL_PLAINTEXT");
    p.put("sasl.mechanism", "PLAIN");
    p.put(
        "sasl.jaas.config",
        "org.apache.kafka.common.security.plain.PlainLoginModule required username=\""
            + user
            + "\" password=\""
            + user
            + "-demo\";");
    return p;
  }

  private static AclBinding allow(
      String principal, ResourceType type, String resource, AclOperation op) {
    return new AclBinding(
        new ResourcePattern(type, resource, PatternType.LITERAL),
        new AccessControlEntry("User:" + principal, "*", op, AclPermissionType.ALLOW));
  }

  /**
   * setup: the admin creates the topic, gives cashier permission to write to it and kitchen
   * permission to read it. write WHO and read WHO: one write, or one read, with that identity.
   */
  static void acl(String action, String who) throws Exception {
    switch (action) {
      case "setup" -> setup();
      case "write" -> write(who);
      case "read" -> read(who);
      default -> throw new IllegalArgumentException("acl setup | write WHO | read WHO");
    }
  }

  private static void setup() throws Exception {
    try (Admin a = Admin.create(secured("admin"))) {
      ensure(a, TOPIC, 1, (short) 1, Map.of());
      a.createAcls(
              List.of(
                  allow("cashier", ResourceType.TOPIC, TOPIC, AclOperation.WRITE),
                  allow("kitchen", ResourceType.TOPIC, TOPIC, AclOperation.READ),
                  allow("kitchen", ResourceType.GROUP, GROUP, AclOperation.READ)))
          .all()
          .get(30, TimeUnit.SECONDS);
      System.out.println("ACL User:cashier WRITE topic " + TOPIC);
      System.out.println("ACL User:kitchen READ topic " + TOPIC);
      System.out.println("ACL User:kitchen READ group " + GROUP);
    }
  }

  private static void write(String who) throws Exception {
    var p = producerProps("secure:9092");
    p.putAll(secured(who));
    // Idempotence is disabled here on purpose. An idempotent producer first asks for a producer id,
    // and that request is authorized by IDEMPOTENT_WRITE on the cluster or by WRITE on some topic,
    // so kitchen would fail there with ClusterAuthorizationException. Without idempotence the
    // denied test reaches the TOPIC permission check and shows TopicAuthorizationException, which
    // is the point of the lesson.
    p.put("enable.idempotence", "false");
    try (KafkaProducer<String, String> producer = new KafkaProducer<>(p)) {
      send(producer, TOPIC, null, null, "order-42", "2 coffees");
    }
  }

  /** Reads the topic as a member of its group, up to the end. It commits nothing. */
  private static void read(String who) throws Exception {
    var p = consumerProps("secure:9092", GROUP, "read_uncommitted");
    p.putAll(secured(who));
    int records = 0;
    try (KafkaConsumer<String, String> consumer = new KafkaConsumer<>(p)) {
      consumer.subscribe(List.of(TOPIC));
      long deadline = System.currentTimeMillis() + WAIT.toMillis();
      boolean end = false;
      while (!end && System.currentTimeMillis() < deadline) {
        for (var r : consumer.poll(Duration.ofMillis(200))) {
          print(r);
          records++;
        }
        var mine = consumer.assignment();
        end =
            !mine.isEmpty()
                && consumer.endOffsets(mine).entrySet().stream()
                    .allMatch(e -> consumer.position(e.getKey()) >= e.getValue());
      }
    }
    System.out.println("RECORDS " + records);
  }
}
