public class JoinOther {
  public static void main(String[] args)
      throws Exception {
    int[] part = new int[2];
    var a = new Thread(() -> {
      part[0] = 10;
    }, "a");
    var b = new Thread(() -> {
      part[1] = 20;
    }, "b");
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println(part[0] + part[1]);
  }
}
