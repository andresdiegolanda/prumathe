import java.util.concurrent.CountDownLatch;

public class NoWait {
  public static void main(String[] args) {
    CountDownLatch never = new CountDownLatch(1);
    Thread.ofVirtual().start(() -> {
      try {
        never.await();
        System.out.println("the gate opened");
      } catch (InterruptedException e) {
        System.out.println("interrupted");
      }
    });
    System.out.println("main ends");
  }
}
