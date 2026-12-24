public class Main {
  public static void main(String[] args) {
    var t = new Thread(() -> {
      Thread.yield();
    });
    t.start();
  }
}
