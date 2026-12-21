public class PoolRun {
  public static void main(String[] args) {
    String a = "Dune";
    String part = "Du";
    String c = part + "ne";
    System.out.println(a == c);
    System.out.println(a.equals(c));
  }
}
