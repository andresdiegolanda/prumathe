import java.util.concurrent.atomic.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var n = new AtomicInteger();
    Runnable r = () -> {
      n.addAndGet(1);
    };
    var t = new Thread(r);
    t.start(); r.run(); t.join();
    System.out.println(n);
  }
}
