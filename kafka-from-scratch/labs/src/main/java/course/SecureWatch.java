package course;

import static course.ClusterWatch.q;

import java.net.InetSocketAddress;
import java.net.Socket;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import org.apache.kafka.clients.admin.Admin;
import org.apache.kafka.clients.admin.OffsetSpec;
import org.apache.kafka.clients.admin.TopicDescription;
import org.apache.kafka.common.TopicPartition;
import org.apache.kafka.common.acl.AclBinding;
import org.apache.kafka.common.acl.AclBindingFilter;

/**
 * Reads the permissions of the separate broker of the security lesson for the live viewer: its
 * ACLs, and how many records each of its topics keeps. That broker is up only during that lesson
 * and is not part of the course cluster, so it is read apart, in a thread of its own: whether it
 * answers or not never delays the reading of the cluster. It only describes and lists.
 */
final class SecureWatch {
  private static final String HOST = "secure";
  private static final int PORT = 9092;
  private static final long EVERY_MS = 1000;
  private static final long ABSENT_EVERY_MS = 3000;

  private volatile String json = "null";
  private Admin admin;

  /** What the page shows of that broker, or null while it is not running. */
  String json() {
    return json;
  }

  void start() {
    Thread loop = new Thread(this::watch, "visor-secure");
    loop.setDaemon(true);
    loop.start();
  }

  private void watch() {
    while (true) {
      String read = "null";
      // The connection is tried first: a client created while the broker is down would only fill
      // the log with warnings.
      if (listening()) {
        try {
          if (admin == null) {
            admin = client();
          }
          read = read();
        } catch (Exception e) {
          // Starting, stopping, or not there any more: nothing to show until the next reading.
          close();
        }
      } else {
        close();
      }
      json = read;
      try {
        Thread.sleep(read.equals("null") ? ABSENT_EVERY_MS : EVERY_MS);
      } catch (InterruptedException e) {
        return;
      }
    }
  }

  private static boolean listening() {
    try (Socket s = new Socket()) {
      s.connect(new InetSocketAddress(HOST, PORT), 500);
      return true;
    } catch (Exception e) {
      return false;
    }
  }

  private static Admin client() {
    // The demo administrator, the same one that acl setup uses.
    var p = Security.secured("admin");
    p.put("client.id", "course-visor-secure");
    p.put("request.timeout.ms", "2000");
    p.put("default.api.timeout.ms", "3000");
    return Admin.create(p);
  }

  private void close() {
    if (admin != null) {
      admin.close(java.time.Duration.ofSeconds(1));
      admin = null;
    }
  }

  private String read() throws Exception {
    var names = new TreeSet<>(admin.listTopics().names().get(4, TimeUnit.SECONDS));
    Map<TopicPartition, OffsetSpec> first = new HashMap<>();
    Map<TopicPartition, OffsetSpec> last = new HashMap<>();
    if (!names.isEmpty()) {
      for (TopicDescription d :
          admin.describeTopics(names).allTopicNames().get(4, TimeUnit.SECONDS).values()) {
        d.partitions()
            .forEach(
                p -> {
                  first.put(new TopicPartition(d.name(), p.partition()), OffsetSpec.earliest());
                  last.put(new TopicPartition(d.name(), p.partition()), OffsetSpec.latest());
                });
      }
    }
    var starts = admin.listOffsets(first).all().get(4, TimeUnit.SECONDS);
    var ends = admin.listOffsets(last).all().get(4, TimeUnit.SECONDS);
    String topics =
        names.stream()
            .map(
                n -> {
                  long kept =
                      ends.entrySet().stream()
                          .filter(e -> e.getKey().topic().equals(n))
                          .mapToLong(e -> e.getValue().offset() - starts.get(e.getKey()).offset())
                          .sum();
                  return "[" + q(n) + "," + kept + "]";
                })
            .collect(Collectors.joining(",", "[", "]"));
    List<AclBinding> acls =
        admin.describeAcls(AclBindingFilter.ANY).values().get(4, TimeUnit.SECONDS).stream()
            .sorted(
                Comparator.comparing((AclBinding a) -> a.entry().principal())
                    .thenComparing(a -> a.pattern().resourceType().toString(), Comparator.reverseOrder())
                    .thenComparing(a -> a.pattern().name())
                    .thenComparing(a -> a.entry().operation().toString()))
            .toList();
    return "{\"topics\":"
        + topics
        + ",\"acls\":"
        + acls.stream()
            .map(
                a ->
                    "["
                        + q(a.entry().principal())
                        + ","
                        + q(a.entry().operation().toString())
                        + ","
                        + q(a.pattern().resourceType().toString())
                        + ","
                        + q(a.pattern().name())
                        + ","
                        + q(a.entry().permissionType().toString())
                        + "]")
            .collect(Collectors.joining(",", "[", "]"))
        + "}";
  }
}
