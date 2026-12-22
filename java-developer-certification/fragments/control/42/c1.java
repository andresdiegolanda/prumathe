public class Main {
  public static void main(String[] args)
      throws InterruptedException {
    Thread t = Thread.ofVirtual()
        .unstarted(() ->
            System.out.println("t"));
    t.join();
    System.out.println("main");
  }
}
