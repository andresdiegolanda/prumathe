public class WhoIsFirst {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() ->
        System.out.println("t"));
    t.start();
    t.join();
    System.out.println("main");
  }
}
