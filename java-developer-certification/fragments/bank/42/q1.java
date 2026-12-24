import java.util.concurrent.*;
public class Main {
  public static void main(String[] args) {
    var gate = new CountDownLatch(1);
    Thread.startVirtualThread(() -> {
      try {
        gate.await();
      } catch (InterruptedException e) {
      } finally {
        System.out.println("closed");
      }
    });
    System.out.println("main");
  }
}
