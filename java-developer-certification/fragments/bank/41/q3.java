public class Main {
  public static void main(String[] args)
      throws Exception {
    var t = new Thread(() -> { });
    try {
      t.start();
      t.start();
    } catch (IllegalArgumentException e) {
      System.out.print("again ");
    }
    t.join();
    System.out.println(t.getState());
  }
}
