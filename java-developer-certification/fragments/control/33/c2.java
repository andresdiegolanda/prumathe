public class Main {
  public static void main(String[] args) {
    String s = "Dune";
    Rule rule = s -> s.isEmpty();
    System.out.println(rule.ok(""));
  }
}
interface Rule {
  boolean ok(String s);
}
