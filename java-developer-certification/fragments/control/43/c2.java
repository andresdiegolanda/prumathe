public class Main {
  static synchronized void all() {
    System.out.println("all");
  }
  public static void main(String[] args)
      throws InterruptedException {
    var m = new Main();
    synchronized (m) {
      var t = new Thread(() -> all());
      t.start();
      t.join();
      System.out.println("main");
    }
  }
}
