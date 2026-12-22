import java.util.concurrent.*;

public class Main {
  public static void main(String[] args) {
    var pool =
        Executors.newFixedThreadPool(1);
    Future<?> f = pool.execute(
        () -> System.out.println("hi"));
    pool.shutdown();
  }
}
