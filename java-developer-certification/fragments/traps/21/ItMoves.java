public class ItMoves {
  public static void main(String[] args) {
    int days = 14;
    Runnable r = new Runnable() {
      public void run() {
        System.out.println(days);
      }
    };
    days++;
    r.run();
  }
}
