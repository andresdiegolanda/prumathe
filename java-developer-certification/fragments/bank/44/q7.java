import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    var f = pool.submit(() ->
        System.out.print("hi "));
    System.out.println(f.get());
    pool.shutdown();
  }
}
