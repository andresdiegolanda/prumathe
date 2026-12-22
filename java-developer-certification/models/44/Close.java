import java.util.concurrent.*;
public class Close {
  static void work() {
    int n = 1;
  }
  public static void main(String[] args) {
    var pool =
        Executors.newFixedThreadPool(1);
    pool.execute(() -> work());
    pool.execute(() -> work());
    pool.shutdown();
    System.out.println("main ends");
  }
}
