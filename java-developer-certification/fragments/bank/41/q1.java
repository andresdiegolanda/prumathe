public class Main {
  static void who() {
    var t = Thread.currentThread();
    System.out.print(t.getName() + " ");
  }
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() -> who(), "t");
    t.run();
    t.start();
    t.join();
    System.out.println("end");
  }
}
