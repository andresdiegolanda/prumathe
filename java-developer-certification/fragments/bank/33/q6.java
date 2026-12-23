public class Main {
  static String s = "Dune";
  public static void main(String[] args) {
    Rule rule = s -> s.length() == 4;
    System.out.print(rule.ok("Ulysses"));
    System.out.println(" " + s);
  }
}
interface Rule {
  boolean ok(String s);
}
