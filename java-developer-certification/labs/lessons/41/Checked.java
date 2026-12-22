public class Checked {
  public static void main(String[] args) {
    Thread t = new Thread(() -> {
      Thread.sleep(100);
      System.out.println("rested");
    });
    t.start();
  }
}
