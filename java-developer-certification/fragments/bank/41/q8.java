public class Main {
  public static void main(String[] args) {
    var t = new Thread(() -> {
      try {
        Thread.sleep(60_000);
        System.out.println("slept");
      } catch (InterruptedException e) {
        var me = Thread.currentThread();
        System.out.println(
            me.isInterrupted());
      }
    });
    t.start();
    t.interrupt();
  }
}
