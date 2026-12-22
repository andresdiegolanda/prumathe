public class Monitor {
  int count;
  void add() {
    synchronized (this) {
      int n = count + 1;
      count = n;
    }
  }
  public static void main(String[] args)
      throws Exception {
    var box = new Monitor();
    var a = new Thread(box::add, "a");
    var b = new Thread(box::add, "b");
    a.start(); b.start();
    a.join(); b.join();
  }
}
