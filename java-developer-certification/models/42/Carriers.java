import java.util.concurrent.*;
public class Carriers {
  static void pass(CountDownLatch gate) {
    try { gate.await(); }
    catch (InterruptedException e) { }
  }
  public static void main(String[] args)
      throws Exception {
    var gate = new CountDownLatch(1);
    var v = Thread.ofVirtual()
        .name("v", 1);
    var a = v.start(() -> pass(gate));
    var b = v.start(() -> pass(gate));
    var c = v.start(() -> pass(gate));
    gate.countDown();
    a.join(); b.join(); c.join(); } }
