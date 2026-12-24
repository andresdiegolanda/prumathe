public class Main {
  public static void main(String[] args) {
    Rule rule = () -> 7;
    rule = rule.plus(3);
    System.out.println(rule.days());
  }
}
interface Rule {
  int days();
  default Rule plus(int n) {
    return () -> days() + n;
  }
}
