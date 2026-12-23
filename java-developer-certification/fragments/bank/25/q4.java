public class Main {
  public static void main(String[] args) {
    Rule rule = new Loan();
    System.out.println(rule.days());
  }
}
interface Rule {
  int days();
}
class Base {
  int days() { return 21; }
}
class Loan extends Base
    implements Rule {
}
