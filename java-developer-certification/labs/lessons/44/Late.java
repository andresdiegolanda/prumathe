import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.RejectedExecutionException;

public class Late {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(1);
    Future<String> before = pool.submit(() -> "submitted before: it runs");
    pool.shutdown();
    try {
      pool.submit(() -> "submitted after");
    } catch (RejectedExecutionException e) {
      System.out.println("submitted after: rejected");
    }
    System.out.println(before.get());
  }
}
