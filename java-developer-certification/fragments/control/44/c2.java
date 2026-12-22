import java.util.concurrent.*;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var a = pool.submit(() -> 1);
    var b = pool.submit(() -> 2);
    pool.shutdown();
    System.out.println(a.get() + b.get());
  }
}
