public class Main {
  public static void main(String[] args)
      throws Exception {
    var a = new Object();
    var b = new Object();
    var t = new Thread(() -> {
      synchronized (b) {
        System.out.print("t ");
      }
    });
    synchronized (a) {
      t.start(); t.join();
      System.out.println("main");
    }
  }
}
