import java.util.concurrent.*;
public class NobodyWaits {
  public static void main(String[] args) {
    var gate = new CountDownLatch(1);
    Thread.startVirtualThread(() -> {
      try { gate.await(); }
      catch (InterruptedException e) { }
      System.out.println("task");
    });
    System.out.println("main ends");
  }
}
