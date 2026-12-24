import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var n = new AtomicInteger(3);
    var pool = Executors
        .newScheduledThreadPool(1);
    Runnable r = () -> System.out.print(
        6 / n.decrementAndGet());
    var f = pool.scheduleAtFixedRate(r,
        0, 1, TimeUnit.MILLISECONDS);
    try { f.get(); }
    catch (ExecutionException e) { }
    pool.shutdown();
  }
}
