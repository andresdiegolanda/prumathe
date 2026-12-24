import java.util.*;
import java.util.concurrent.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var tasks =
        new ArrayList<Callable<String>>();
    tasks.add(() -> "a");
    var pool =
        Executors.newFixedThreadPool(1);
    List<Future<String>> r =
        pool.invokeAll(tasks);
    pool.shutdown();
  }
}
