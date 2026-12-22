public class Daemon {
  public static void main(String[] args) {
    Thread t = Thread.ofVirtual().unstarted(() -> System.out.println("hi"));
    t.setDaemon(false);
    t.start();
  }
}
