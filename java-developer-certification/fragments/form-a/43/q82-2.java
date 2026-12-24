import java.util.concurrent.atomic.*;
public class Main {
  public static void main(String[] args) {
    var n = new AtomicInteger(5);
    int a = n.getAndIncrement();
    int b = n.incrementAndGet();
    boolean c = n.compareAndSet(6, 9);
    System.out.println(a + " " + b
        + " " + c + " " + n);
  }
}
