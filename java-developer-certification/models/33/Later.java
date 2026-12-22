public class Later {
  public static void main(String[] args) {
    Runnable task =
        () -> System.out.println("lent");
    System.out.println("ready");
    task.run();
    task.run();
  }
}
