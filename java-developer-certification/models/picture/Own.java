public class Own {
  int count;
  void add() {
    int n = count;
    count = n + 1;
  }
  public static void main(String[] args)
      throws Exception {
    var box = new Own();
    var t = new Thread(box::add, "t");
    t.run();
    t.start();
    t.join();
    System.out.println(box.count);
  }
}
