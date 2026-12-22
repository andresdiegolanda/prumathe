import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Fails {
  public static void main(String[] args) throws InterruptedException {
    ExecutorService pool = Executors.newSingleThreadExecutor();
    Future<Integer> f = pool.submit(() -> Integer.parseInt("ten"));
    try {
      System.out.println(f.get());
    } catch (ExecutionException e) {
      System.out.println("get threw " + e.getClass().getSimpleName());
      System.out.println("because of " + e.getCause().getClass().getSimpleName());
    }
    pool.shutdown();
  }
}
