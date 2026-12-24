import java.util.concurrent.*;
public class Main {
  public static void main(String[] args) {
    try (var pool = Executors
        .newFixedThreadPool(1)) {
      pool.submit(() -> {
        throw new Exception();
      });
    }
    System.out.println("ok");
  }
}
