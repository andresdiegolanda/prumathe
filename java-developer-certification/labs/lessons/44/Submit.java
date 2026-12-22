import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Submit {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    Runnable speaks = () -> System.out.println("a Runnable gives no result");
    Callable<Integer> adds = () -> 40 + 2;
    Future<?> first = pool.submit(speaks);
    System.out.println("its Future gives " + first.get());
    Future<Integer> second = pool.submit(adds);
    System.out.println("the one of a Callable gives " + second.get());
    pool.shutdown();
  }
}
