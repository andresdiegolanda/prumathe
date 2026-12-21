public class Texts {
  public static void main(String[] args) {
    String a = "Dune";
    String b = "Dune";
    String c = new String("Dune");
    String part = "Du";
    String d = part + "ne";
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a == d);
    System.out.println(a.equals(d));
  }
}
