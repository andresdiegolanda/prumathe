import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

public class Many {
  public static void main(String[] args) throws InterruptedException {
    long from = System.currentTimeMillis();
    AtomicInteger done = new AtomicInteger();
    List<Thread> all = new ArrayList<>();
    for (int i = 0; i < 10_000; i++) {
      all.add(Thread.startVirtualThread(() -> {
        try {
          Thread.sleep(1000);
        } catch (InterruptedException e) {
          return;
        }
        done.incrementAndGet();
      }));
    }
    for (Thread t : all) t.join();
    System.out.println("~ milliseconds: " + (System.currentTimeMillis() - from));
    System.out.println("threads that slept a second: " + done.get());
  }
}
