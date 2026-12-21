public class Pool {
  public static void main(String[] args) {
    String a = "Dune";
    String b = "Dune";
    String c = new String("Dune");
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a.equals(c));
  }
}
