import java.util.concurrent.*;
public class Ride {
  public static void main(String[] args)
      throws Exception {
    var gate = new CountDownLatch(1);
    var pool = Executors
      .newVirtualThreadPerTaskExecutor();
    var f = pool.submit(() -> {
      gate.await();
      return 21 * 2; });
    pool.submit(() -> 7).get();
    gate.countDown();
    System.out.println(f.get());
    pool.close();
  }
}
