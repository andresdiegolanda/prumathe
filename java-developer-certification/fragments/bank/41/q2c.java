public class Main {
  public static void main(String[] args)
      throws Exception {
    var main = Thread.currentThread();
    Runnable r = () -> System.out.println(
        Thread.currentThread() == main);
    Thread.ofVirtual().unstarted(r).run();
  }
}
