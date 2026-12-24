import java.util.concurrent.*;
public class InAnotherOne {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(() -> 7 / 0);
    pool.shutdown();
    try {
      f.get();
    } catch (ExecutionException e) {
      System.out.println(e.getCause());
    }
  }
}
