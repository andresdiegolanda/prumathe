public class JustOne {
  public static void main(String[] args) {
    Rule rule = new Loan();
    System.out.println(rule.days());
  }
}
@FunctionalInterface
interface Rule {
  int days();
  boolean equals(Object o);
  default int max() { return 30; }
}
class Loan implements Rule {
  public int days() { return 7; }
}
