public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() -> { });
    t.start();
    t.join();
    new Thread(t).start();
    System.out.println("ok");
  }
}
