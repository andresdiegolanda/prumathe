public class Main {
  public static void main(String[] args) {
    Object a = "Dune";
    String b = "Dune";
    show(a);
    show(b);
  }

  static void show(Object x) {
    System.out.println("Object");
  }

  static void show(String x) {
    System.out.println("String");
  }
}
