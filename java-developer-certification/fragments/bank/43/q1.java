import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var n = new AtomicInteger();
    var both = new Phaser(2);
    Runnable r = () -> {
      int v = n.get();
      both.arriveAndAwaitAdvance();
      n.set(v + 1);
    };
    var t = new Thread(r);
    t.start(); r.run(); t.join();
    System.out.println(n);
  }
}
