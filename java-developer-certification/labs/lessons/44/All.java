import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class All {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(3);
    List<Callable<String>> tasks = List.of(() -> done("one"), () -> done("two"), () -> done("three"));
    for (Future<String> f : pool.invokeAll(tasks)) {
      System.out.println(f.isDone() + " " + f.get());
    }
    pool.shutdown();
  }

  static String done(String name) {
    System.out.println("~ " + name + " runs in " + Thread.currentThread().getName());
    return name;
  }
}
