public class Scope {
  public static void main(String[] args) {
    System.out.println(size("Dune") + " " + size(14) + " " + size(null));
    Object any = "Emma";
    if (any instanceof String s && s.length() == 4) System.out.println(s);
    while (!(any instanceof Integer n)) any = 7;
    System.out.println(n + 1);
  }

  static int size(Object any) {
    if (!(any instanceof String s)) return -1;
    return s.length();
  }
}
