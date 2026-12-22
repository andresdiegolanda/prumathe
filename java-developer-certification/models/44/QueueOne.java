import java.util.concurrent.*;
public class QueueOne {
  static int twice(int n) {
    int r = n * 2;
    return r;
  }
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var a = pool.submit(() -> twice(1));
    var b = pool.submit(() -> twice(2));
    var c = pool.submit(() -> twice(3));
    System.out.println(c.get());
    pool.shutdown();
  }
}
