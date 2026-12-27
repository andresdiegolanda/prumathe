package course;

import static course.Kafka.WAIT;
import static course.Kafka.admin;
import static course.Kafka.ensure;
import static course.Kafka.topic;

import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.stream.Collectors;
import org.apache.kafka.clients.admin.Admin;
import org.apache.kafka.clients.admin.ConsumerGroupDescription;
import org.apache.kafka.clients.admin.ConsumerGroupListing;
import org.apache.kafka.clients.admin.NewPartitions;
import org.apache.kafka.clients.admin.NewTopic;
import org.apache.kafka.common.config.ConfigResource;

/** Lesson topics: preparation, description, offsets and partition changes. */
final class Topics {
  private Topics() {}

  /** The consumer groups a lesson creates, so preparation can reset them when they are idle. */
  static Set<String> knownGroups(int n) {
    return switch (n) {
      case 8 -> Set.of("kitchen", "billing");
      case 9 -> Set.of("bookmarks");
      case 10 -> Set.of("loop");
      case 11 -> Set.of("team");
      case 17 -> Set.of("delivery-demo");
      case 19 -> Set.of("eos-19");
      case 22 -> Set.of("connect-orders-sink");
      case 24 -> Set.of("course-count-24", "course-paid-24");
      case 25 -> Set.of("course-joins-25");
      case 26 -> Set.of("course-window-26");
      case 27 -> Set.of("course-tasks-27");
      case 29 -> Set.of("ops");
      case 30 -> Set.of("console");
      case 31 -> Set.of("cli-readers");
      case 33 -> Set.of("workers");
      case 34 -> Set.of("eos-34", "tickets-34");
      case 35 -> Set.of("spring-kitchen");
      default -> Set.of();
    };
  }

  /**
   * Deletes and recreates only this lesson's topics (labN, labN-*, and its Streams internals) with
   * the configuration the lesson needs. Refuses to run while a known lab group still has members.
   * Lesson 31 creates its topic with Kafka's own script, so for it preparation only deletes.
   */
  static void prepare(int n) throws Exception {
    String name = topic(n);
    try (Admin a = admin()) {
      // 1. The groups of this lesson: refused if one still has members, deleted if idle.
      Set<String> existingGroups =
          a.listConsumerGroups().all().get(30, TimeUnit.SECONDS).stream()
              .map(ConsumerGroupListing::groupId)
              .collect(Collectors.toSet());
      Set<String> groups = new HashSet<>(knownGroups(n));
      // Lesson 26 starts one more application for each grace period you try.
      existingGroups.stream()
          .filter(g -> n == 26 && g.startsWith("course-window-26-grace-"))
          .forEach(groups::add);
      for (String g : groups) {
        if (existingGroups.contains(g)) {
          ConsumerGroupDescription d =
              a.describeConsumerGroups(List.of(g)).all().get(30, TimeUnit.SECONDS).get(g);
          if (!d.members().isEmpty()) {
            throw new IllegalStateException(
                "Stop all members of " + g + " before preparing this lesson.");
          }
          a.deleteConsumerGroups(List.of(g)).all().get(30, TimeUnit.SECONDS);
        }
      }
      // 2. The topics of this lesson, and the internal topics of its Streams application, deleted.
      Set<String> all = a.listTopics().names().get(30, TimeUnit.SECONDS);
      List<String> remove =
          all.stream()
              .filter(
                  x ->
                      x.equals(name)
                          || x.startsWith(name + "-")
                          || (n == 24 && x.startsWith("course-count-24-"))
                          || (n == 24 && x.startsWith("course-paid-24-"))
                          || (n == 26 && x.startsWith("course-window-26-"))
                          || (n == 25 && x.startsWith("course-joins-25-"))
                          || (n == 27 && x.startsWith("course-tasks-27-")))
              .toList();
      if (!remove.isEmpty()) {
        a.deleteTopics(remove).all().get(30, TimeUnit.SECONDS);
        // Deletion finishes in the background: wait until the names are gone before creating them.
        long end = System.nanoTime() + WAIT.toNanos();
        while (!Collections.disjoint(a.listTopics().names().get(30, TimeUnit.SECONDS), remove)) {
          if (System.nanoTime() > end) {
            throw new TimeoutException("Wait for topic deletion, then repeat prepare.");
          }
          Thread.sleep(250);
        }
      }
      if (n == 31) {
        System.out.println(
            "READY "
                + name
                + " does not exist now. This lesson creates it with kafka-topics.sh. Only this"
                + " lesson's Kafka data was reset.");
        return;
      }
      // 3. The topic again, empty: three partitions where the lesson compares them, one otherwise,
      // always three replicas, and the configuration its experiment needs.
      int count = Set.of(4, 5, 7, 8, 11, 25, 27, 29, 30, 33, 34, 35).contains(n) ? 3 : 1;
      Map<String, String> config = new HashMap<>();
      config.put("min.insync.replicas", n == 13 ? "3" : "2");
      // Retention and compaction in seconds, not days, so that the lesson sees them happen.
      if (n == 15) {
        config.put("retention.ms", "10000");
        config.put("segment.ms", "1000");
        config.put("file.delete.delay.ms", "1000");
      }
      if (n == 16) {
        config.put("cleanup.policy", "compact");
        config.put("segment.ms", "1000");
        config.put("min.cleanable.dirty.ratio", "0.01");
        config.put("max.compaction.lag.ms", "10000");
        config.put("delete.retention.ms", "60000");
      }
      if (n == 12) {
        // Explicit placement so the lesson knows which broker starts as leader.
        a.createTopics(List.of(new NewTopic(name, Map.of(0, List.of(1, 2, 3))).configs(config)))
            .all()
            .get(30, TimeUnit.SECONDS);
      } else {
        ensure(a, name, count, (short) 3, config);
      }
      // 4. The other topics some lessons use: outputs, tables, dead letters.
      if (n == 17) {
        ensure(a, "lab17-effects", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 19 || n == 34) {
        ensure(a, name + "-output", count, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 24) {
        ensure(
            a,
            "lab24-counts",
            1,
            (short) 3,
            Map.of("cleanup.policy", "compact", "min.insync.replicas", "2"));
        ensure(a, "lab24-paid", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 26) {
        ensure(a, "lab26-windows", 1, (short) 3, Map.of("min.insync.replicas", "2"));
        ensure(a, "lab26-other-grace", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 25) {
        ensure(
            a,
            "lab25-customers",
            1,
            (short) 3,
            Map.of("cleanup.policy", "compact", "min.insync.replicas", "2"));
        ensure(a, "lab25-enriched", 3, (short) 3, Map.of("min.insync.replicas", "2"));
        ensure(a, "lab25-totals", 3, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 27) {
        ensure(a, "lab27-sums", 3, (short) 3, Map.of("min.insync.replicas", "2"));
        ensure(a, "lab27-dlq", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 14) {
        ensure(a, "lab14-numbers", 1, (short) 3, Map.of("min.insync.replicas", "2"));
        ensure(a, "lab14-dlq", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      if (n == 22) {
        ensure(a, "lab22-dlq", 1, (short) 3, Map.of("min.insync.replicas", "2"));
      }
      System.out.println(
          "READY "
              + name
              + " partitions="
              + count
              + " replicas=3. Only this lesson's Kafka data was reset.");
    }
  }

  /**
   * Partitions, leaders, replicas and ISR, plus the four configuration keys the lessons discuss.
   */
  static void describe(int n) throws Exception {
    try (Admin a = admin()) {
      for (var d :
          a.describeTopics(List.of(topic(n))).allTopicNames().get(30, TimeUnit.SECONDS).values()) {
        // Each partition with its leader, its replicas and its ISR.
        System.out.println(d);
        // The configuration of the topic, reduced to the keys the lessons talk about.
        var cr = new ConfigResource(ConfigResource.Type.TOPIC, d.name());
        System.out.println(
            a
                .describeConfigs(List.of(cr))
                .all()
                .get(30, TimeUnit.SECONDS)
                .get(cr)
                .entries()
                .stream()
                .filter(
                    x ->
                        Set.of(
                                "min.insync.replicas",
                                "cleanup.policy",
                                "retention.ms",
                                "segment.ms")
                            .contains(x.name()))
                .toList());
      }
    }
  }

  /**
   * Raises the partition count; it can never go down. The new partitions start empty, and from then
   * on the default partitioner sends some keys to a different partition.
   */
  static void expand(int n, int partitions) throws Exception {
    try (Admin a = admin()) {
      a.createPartitions(Map.of(topic(n), NewPartitions.increaseTo(partitions)))
          .all()
          .get(30, TimeUnit.SECONDS);
      System.out.println("EXPANDED");
    }
  }

  /** Who answers: the ID of the cluster and the brokers that the bootstrap address leads to. */
  static void cluster() throws Exception {
    try (Admin a = admin()) {
      System.out.println("CLUSTER " + a.describeCluster().clusterId().get(30, TimeUnit.SECONDS));
      System.out.println("BROKERS " + a.describeCluster().nodes().get(30, TimeUnit.SECONDS));
    }
  }
}
