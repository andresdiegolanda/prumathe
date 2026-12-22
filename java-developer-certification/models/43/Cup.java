import java.util.concurrent.*;
public class Cup {
  static void go(Cup x, Cup y,
      CountDownLatch m) {
    synchronized (x) {
      try { m.countDown(); m.await(); }
      catch (InterruptedException e) { }
      synchronized (y) { }
    }
  }
  public static void main(String[] args) {
    var p = new Cup(); var q = new Cup();
    var m = new CountDownLatch(2);
    new Thread(() -> go(p, q, m)).start();
    new Thread(() -> go(q, p, m)).start();
  }
}
