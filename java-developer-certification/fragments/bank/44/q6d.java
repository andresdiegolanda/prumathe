import java.util.concurrent.*;
public class Main {
  public static void main(String[] args) {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.execute(() -> { });
    pool.shutdown();
  }
}
