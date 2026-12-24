public class Main {
  void look() {
    System.out.println(
        Thread.holdsLock(this));
  }
  Runnable a() { return () -> {
    synchronized (this) { look(); } };
  }
  Runnable b() { return new Runnable() {
    public void run() {
      synchronized (this) { look(); }
    } }; }
  public static void main(String[] args) {
    var m = new Main();
    m.a().run(); m.b().run();
  }
}
