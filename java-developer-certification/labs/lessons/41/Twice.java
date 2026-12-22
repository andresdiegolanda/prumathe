public class Twice {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(() -> System.out.println("once"));
    t.start();
    t.join();
    t.start();
  }
}
