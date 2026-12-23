public class StaysThere {
  public static void main(String[] args) {
    System.out.println(Loan.max());
  }
}
interface Rule {
  static int max() { return 3; }
}
class Loan implements Rule { }
