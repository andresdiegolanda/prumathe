public class Order {
  public static void main(String[] args) throws InterruptedException {
    Thread a = new Thread(() -> count("a"));
    Thread b = new Thread(() -> count("b"));
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println("both ended");
  }

  static void count(String name) {
    for (int i = 1; i <= 5; i++) {
      System.out.println("~ " + name + " " + i);
    }
  }
}
