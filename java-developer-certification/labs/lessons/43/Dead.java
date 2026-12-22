import java.util.concurrent.CountDownLatch;

public class Dead {
  static final Object LEFT = new Object(), RIGHT = new Object();
  static final CountDownLatch BOTH = new CountDownLatch(2);

  public static void main(String[] args) {
    new Thread(() -> take(LEFT, RIGHT), "a").start();
    new Thread(() -> take(RIGHT, LEFT), "b").start();
    System.out.println("main ends");
  }

  static void take(Object first, Object second) {
    synchronized (first) {
      BOTH.countDown();
      try {
        BOTH.await();
      } catch (InterruptedException e) {
        return;
      }
      synchronized (second) {
        System.out.println("never");
      }
    }
  }
}
