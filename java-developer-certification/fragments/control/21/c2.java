public class Main {
  public static void main(String[] args) {
    int days = 14;
    days++;
    Runnable r = new Runnable() {
      public void run() {
        System.out.println(days);
      }
    };
    r.run();
  }
}
