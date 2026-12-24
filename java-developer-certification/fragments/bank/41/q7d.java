public class Main {
  public static void main(String[] args) {
    var t = new Thread(() -> {
      Thread.interrupted();
    });
    t.start();
  }
}
