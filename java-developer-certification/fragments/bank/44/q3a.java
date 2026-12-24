import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(() -> 1 / 0);
    pool.shutdown();
    try {
      f.get();
    } catch (ArithmeticException e) {
      System.out.println("caught");
    }
  }
}
