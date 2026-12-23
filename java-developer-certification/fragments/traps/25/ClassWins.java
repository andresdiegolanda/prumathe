public class ClassWins {
  public static void main(String[] args) {
    Rule rule = new Loan();
    System.out.println(rule.days());
  }
}
interface Rule {
  default int days() { return 7; }
}
class Base {
  public int days() { return 21; }
}
class Loan extends Base
    implements Rule { }
