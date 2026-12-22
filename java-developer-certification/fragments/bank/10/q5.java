public class Main {
  public static void main(String[] args) {
    var a = new StringBuilder("Dune");
    var b = new StringBuilder("Dune");
    String s = a.toString();
    boolean c = s.contentEquals(b);
    boolean d = a.compareTo(b) == 0;
    System.out.println(a.equals(b));
    System.out.println(c);
    System.out.println(s.equals(b));
    System.out.println(d);
  }
}
