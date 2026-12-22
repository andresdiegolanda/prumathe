import java.util.concurrent.*;
public class Get {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    int n = 5;
    Future<Integer> f =
        pool.submit(() -> 10 / n);
    try {
      System.out.println(f.get());
    } catch (ExecutionException e) {
      System.out.println(e.getCause());
    }
    pool.shutdown();
  }
}
