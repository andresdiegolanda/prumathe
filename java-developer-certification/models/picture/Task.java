import java.util.concurrent.*;
public class Task {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(() -> 21 * 2);
    int n = f.get();
    var g = pool.submit(() -> n / 0);
    pool.shutdown();
    try {
      g.get();
    } catch (ExecutionException e) {
      System.out.println(e.getCause());
    }
  }
}
