public class Main {
  static String s = "field ";
  public static void main(String[] args) {
    show("Dune ");
    show(7);
  }
  static void show(Object any) {
    if (any instanceof String s)
      System.out.print(s);
    else
      System.out.print(s);
  }
}
