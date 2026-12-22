public class Race {
  static int count;

  public static void main(String[] args) throws InterruptedException {
    Runnable task = () -> {
      for (int i = 0; i < 100_000; i++) count++;
    };
    Thread a = new Thread(task);
    Thread b = new Thread(task);
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println("~ count: " + count);
    System.out.println("more than 200000: " + (count > 200_000));
  }
}
