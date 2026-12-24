public class ItIsChecked {
  public static void main(String[] args) {
    var t = new Thread(() -> {
      Thread.sleep(10);
    });
    t.start();
  }
}
