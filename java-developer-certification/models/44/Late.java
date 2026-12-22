import java.util.concurrent.*;
public class Late {
  static void work() {
    int n = 1;
  }
  public static void main(String[] args) {
    var pool =
        Executors.newFixedThreadPool(1);
    pool.shutdown();
    try {
      pool.execute(() -> work());
    }
    catch (RejectedExecutionException e) {
      System.out.println("rejected");
    }
  }
}
