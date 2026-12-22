import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class Rate {
  public static void main(String[] args) throws InterruptedException {
    ScheduledExecutorService pool = Executors.newScheduledThreadPool(1);
    CountDownLatch three = new CountDownLatch(3);
    long from = System.currentTimeMillis();
    pool.scheduleAtFixedRate(() -> {
      if (three.getCount() == 0) return;
      System.out.println("~ at " + (System.currentTimeMillis() - from) + " ms");
      three.countDown();
    }, 0, 200, TimeUnit.MILLISECONDS);
    three.await();
    pool.shutdown();
    System.out.println("three turns, and shutdown ended it: " + pool.awaitTermination(5, TimeUnit.SECONDS));
  }
}
