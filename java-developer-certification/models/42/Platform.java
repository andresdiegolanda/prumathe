import java.util.concurrent.*;
public class Platform {
  static void pass(CountDownLatch gate) {
    try { gate.await(); }
    catch (InterruptedException e) { }
  }
  public static void main(String[] args) {
    var gate = new CountDownLatch(1);
    Thread t = Thread.ofPlatform()
        .name("t")
        .start(() -> pass(gate));
    System.out.println("main ends");
  }
}
