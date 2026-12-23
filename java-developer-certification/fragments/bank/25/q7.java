public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
interface Rule {
  static int max() { return 3; }
  default int two() { return max() * 2; }
}
class Loan implements Rule {
  int a() { return max(); }
  int b() { return Rule.max(); }
  int c() { return two(); }
  int d() { return Loan.max(); }
}
