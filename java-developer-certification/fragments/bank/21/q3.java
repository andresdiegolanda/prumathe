public class Main {
  public static void main(String[] args) {
    int n = 1;
    // here
    Runnable r = new Runnable() {
      public void run() {
        System.out.println(n);
      }
    };
    r.run();
  }
}
