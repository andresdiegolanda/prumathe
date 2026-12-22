public class Start {
  public static void main(String[] args) {
    Thread t = new Thread(() -> {
      int n = 1;
      n = n + 1;
      System.out.println("n: " + n);
    }, "t");
    t.start();
  }
}
