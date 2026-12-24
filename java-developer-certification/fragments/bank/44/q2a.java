import java.util.*;
import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    pool.submit(() -> 1).get();
    System.out.println(pool.isShutdown());
    pool.shutdown();
  }
}
