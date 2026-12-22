public class Main {
  public static void main(String[] args)
      throws InterruptedException {
    Thread t = new Thread(() ->
        System.out.println("hi"));
    t.start();
    t.join();
    t.start();
    System.out.println("end");
  }
}
