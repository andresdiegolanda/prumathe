public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
interface Rule {
  private int base() { return 7; }
  private static int more() { return 2; }
  default int a() { return base(); }
  default int b() { return more(); }
  static int c() { return more(); }
  static int d() { return base(); }
}
class Loan implements Rule {
  int e() { return a() + b(); }
  int f() { return base(); }
}
