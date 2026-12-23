public class Main {
  public static void main(String[] args) {
    int[] n = {1};
    Runnable r = new Runnable() {
      public void run() {
        n[0]++;
      }
    };
    r.run();
    r.run();
    System.out.println(n[0]);
  }
}
