public class Main {
  public static void main(String[] args) {
    Thread t = new Thread(() -> {
      Thread.sleep(10);
      System.out.println("hi");
    });
    t.start();
    System.out.println("end");
  }
}
