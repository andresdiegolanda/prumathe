import java.util.concurrent.*;
public class Main {
  public static void main(String[] args) {
    try (var pool = Executors
        .newFixedThreadPool(1)) {
      pool.execute(() -> {
        Thread.sleep(1);
        return 1;
      });
    }
    System.out.println("ok");
  }
}
