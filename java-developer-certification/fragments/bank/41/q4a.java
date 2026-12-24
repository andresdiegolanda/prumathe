public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() -> { });
    t.start();
    t.join();
    t.run();
    System.out.println("ok");
  }
}
