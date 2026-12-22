public class States {
  public static void main(String[] args) throws InterruptedException {
    Thread t = new Thread(() -> System.out.println("t is running"));
    System.out.println(t.getState() + " " + t.isAlive());
    t.start();
    t.join();
    System.out.println(t.getState() + " " + t.isAlive());
  }
}
