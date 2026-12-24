public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() -> { });
    t.start();
    t.join();
    // here
    System.out.println("ok");
  }
}
