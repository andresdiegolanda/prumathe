public class Main {
  static void who() {
    System.out.println(
        Thread.currentThread().getName());
  }
  public static void main(String[] args) {
    Thread t = new Thread(
        () -> who(), "t");
    t.run();
    System.out.println("end");
  }
}
