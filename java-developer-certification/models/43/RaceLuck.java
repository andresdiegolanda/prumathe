public class RaceLuck {
  int count;
  void add() {
    int n = count;
    n = n + 1;
    count = n;
  }
  public static void main(String[] args)
      throws Exception {
    var box = new RaceLuck();
    var a = new Thread(box::add, "a");
    var b = new Thread(box::add, "b");
    a.start(); b.start();
    a.join(); b.join();
  }
}
