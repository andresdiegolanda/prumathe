public class Interrupt {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(() -> {
      try {
        Thread.sleep(60_000);
        System.out.println("a whole minute");
      } catch (InterruptedException e) {
        System.out.println("cut short: " + e.getMessage());
        System.out.println("still marked: " + Thread.currentThread().isInterrupted());
      }
    });
    t.start();
    t.interrupt();
    t.join();
    System.out.println("t ended");
  }
}
