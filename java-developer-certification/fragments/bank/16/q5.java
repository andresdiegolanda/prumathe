public class Main {
  int days = 7;
  static int max = 3;
  public static void main(String[] args) {
    System.out.println("ok");
  }
  static int a() { return max; }
  static int b() { return days; }
  static int c(Main m) { return m.days; }
  static int d() { return this.max; }
  int e() { return days + max; }
}
