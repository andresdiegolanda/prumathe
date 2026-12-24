import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(() -> 7);
    pool.shutdown();
    System.out.print(f.get());
    try {
      pool.submit(() -> 8);
    }
    catch (RejectedExecutionException e) {
      System.out.println(" no");
    }
  }
}
