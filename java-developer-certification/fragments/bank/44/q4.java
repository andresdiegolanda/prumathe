import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(
        () -> Integer.parseInt("x"));
    pool.shutdown();
    pool.awaitTermination(1,
        TimeUnit.MINUTES);
    System.out.println(f.isDone());
  }
}
