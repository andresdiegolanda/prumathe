import java.util.concurrent.*;
public class Queue {
  static int twice(int n) {
    int r = n * 2;
    return r;
  }
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(2);
    var a = pool.submit(() -> twice(1));
    var b = pool.submit(() -> twice(2));
    var c = pool.submit(() -> twice(3));
    System.out.println(c.get());
    pool.shutdown();
  }
}
