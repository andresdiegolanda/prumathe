public class CupOrder {
  static void go(CupOrder x, CupOrder y) {
    synchronized (x) {
      synchronized (y) {
        int both = 2;
      }
    }
  }
  public static void main(String[] args) {
    var p = new CupOrder();
    var q = new CupOrder();
    new Thread(() -> go(p, q)).start();
    new Thread(() -> go(p, q)).start();
  }
}
