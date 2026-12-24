import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
public class Main {
  public static void main(String[] args) {
    var n = new AtomicInteger();
    try (var ex = Executors
    .newVirtualThreadPerTaskExecutor()) {
      for (int i = 1; i <= 3; i++) {
        int k = i;
        ex.execute(() -> n.addAndGet(k));
      }
    }
    System.out.println(n);
  }
}
