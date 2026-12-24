public class Guard {
  int count;
  void add() {
    synchronized (this) {
      count++;
    }
  }
  public static void main(String[] args)
      throws Exception {
    var box = new Guard();
    var t = new Thread(box::add, "t");
    t.start();
    synchronized (box) {
      Thread.sleep(50); box.count++;
    }
    t.join();
    System.out.println(box.count);
  }
}
