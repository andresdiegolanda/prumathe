public class OnceOnly {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() ->
        System.out.println("task"));
    t.start();
    t.join();
    t.start();
  }
}
