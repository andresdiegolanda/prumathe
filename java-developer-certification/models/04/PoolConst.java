public class PoolConst {
  public static void main(String[] args) {
    String a = "Dune";
    String b = "Dune";
    String c = "Du" + "ne";
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a.equals(c));
  }
}
