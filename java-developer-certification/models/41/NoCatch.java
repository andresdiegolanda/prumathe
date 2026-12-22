public class NoCatch {
  public static void main(String[] args) {
    Thread t = new Thread(() -> {
      Thread.sleep(60_000);
      System.out.println("a minute");
    }, "t");
    t.start();
    t.interrupt();
  }
}
