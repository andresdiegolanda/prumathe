public class Main {
  public static void main(String[] args) {
    var t = new Thread(() -> {
      throw new InterruptedException();
    });
    t.start();
  }
}
