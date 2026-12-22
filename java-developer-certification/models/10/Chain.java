public class Chain {
  public static void main(String[] args) {
    StringBuilder a;
    a = new StringBuilder("Dune");
    StringBuilder b = a.append("!");
    b.insert(0, "* ");
    System.out.println(a);
    System.out.println(a == b);
  }
}
