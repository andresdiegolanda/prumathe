import java.util.concurrent.*;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var pool =
        Executors.newFixedThreadPool(1);
    Future<Integer> f =
        pool.submit(() -> 1 / 0);
    try {
      System.out.println(f.get());
    } catch (ArithmeticException e) {
      System.out.println("arithmetic");
    } catch (ExecutionException e) {
      System.out.println("execution");
    }
    pool.shutdown();
  }
}
