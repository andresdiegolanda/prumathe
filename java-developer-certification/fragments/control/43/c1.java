import java.util.concurrent.atomic.*;

public class Main {
  public static void main(String[] args)
      throws InterruptedException {
    var n = new AtomicInteger();
    Runnable r = () -> {
      for (int i = 0; i < 3; i++)
        n.incrementAndGet();
    };
    var a = new Thread(r);
    var b = new Thread(r);
    a.start(); b.start();
    a.join(); b.join();
    System.out.println(n.get());
  }
}
