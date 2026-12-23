public class Main {
  public static void main(String[] args) {
    int n = 1;
    if (n > 5) n = 10;
    Runnable r = new Runnable() {
      public void run() {
        System.out.println(n);
      }
    };
    r.run();
  }
}
