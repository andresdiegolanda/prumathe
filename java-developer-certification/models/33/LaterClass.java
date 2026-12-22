public class LaterClass {
  public static void main(String[] args) {
    Runnable task = new Runnable() {
      public void run() {
        System.out.println("lent");
      }
    };
    System.out.println("ready");
    task.run();
    task.run();
  }
}
