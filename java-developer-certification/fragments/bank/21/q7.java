public class Main {
  public static void main(String[] args) {
    Rule rule = new Rule() {
      int days = 7;
      { days = 9; }
      Rule() { days = 14; }
      public int days() { return days; }
    };
    System.out.println(rule.days());
  }
}
interface Rule {
  int days();
}
