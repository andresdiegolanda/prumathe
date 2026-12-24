public class Main {
  public static void main(String[] args) {
    System.out.print(Rule.MAX + " ");
    Rule[] all = new Rule[2];
    System.out.print("m ");
    System.out.println(Rule.count);
  }
}
class Rule {
  static final int MAX = 3;
  static int count = 5;
  static { System.out.print("s "); }
}
