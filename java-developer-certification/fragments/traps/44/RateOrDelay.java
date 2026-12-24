import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
public class RateOrDelay {
  public static void main(String[] args)
      throws Exception {
    var n = new AtomicInteger(2);
    var pool = Executors
        .newScheduledThreadPool(1);
    Runnable r = () -> System.out.println(
        4 / n.decrementAndGet());
    var f = pool.scheduleWithFixedDelay(r,
        0, 5, TimeUnit.MILLISECONDS);
    try { f.get(); }
    catch (ExecutionException e) { }
    pool.shutdown();
  }
}
