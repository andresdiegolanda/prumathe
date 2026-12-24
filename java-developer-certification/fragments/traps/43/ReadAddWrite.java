import java.util.concurrent.*;
public class ReadAddWrite {
  static int count;
  static void add(Phaser both) {
    int n = count;
    both.arriveAndAwaitAdvance();
    count = n + 1;
  }
  public static void main(String[] args)
      throws Exception {
    var both = new Phaser(2);
    var t = new Thread(() -> add(both));
    t.start(); add(both);
    t.join();
    System.out.println(count);
  }
}
