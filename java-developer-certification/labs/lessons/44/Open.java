import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Open {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(1);
    pool.submit(() -> System.out.println("the task ended")).get();
    System.out.println("main ends");
  }
}
