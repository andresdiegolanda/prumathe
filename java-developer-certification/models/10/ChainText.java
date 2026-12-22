public class ChainText {
  public static void main(String[] args) {
    String a;
    a = new String("Dune");
    String b = a.concat("!");
    b.toUpperCase();
    System.out.println(a);
    System.out.println(a == b);
  }
}
