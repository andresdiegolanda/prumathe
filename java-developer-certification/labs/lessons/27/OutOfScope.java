public class OutOfScope {
  public static void main(String[] args) {
    Object any = "Dune";
    if (any instanceof String s || s.isEmpty()) System.out.println("text");
    if (any instanceof String t) System.out.println(t);
    System.out.println(t.length());
    if (!(any instanceof String u)) System.out.println("no text");
    System.out.println(u.length());
  }
}
