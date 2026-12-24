import java.util.concurrent.*;
public class TooLate {
  public static void main(String[] args) {
    var pool =
        Executors.newFixedThreadPool(1);
    pool.shutdown();
    try {
      pool.execute(() -> { });
    }
    catch (RejectedExecutionException e) {
      System.out.println("rejected");
    }
  }
}
