public class Interrupt {
  public static void main(String[] args) {
    Thread t = new Thread(() -> {
      try {
        Thread.sleep(60_000);
        System.out.println("a minute");
      } catch (InterruptedException e) {
        System.out.println("cut short");
      }
    }, "t");
    t.start();
    t.interrupt();
  }
}
