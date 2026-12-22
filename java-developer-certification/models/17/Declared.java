public class Declared {
  public static void main(String[] args) {
    Object title = "Dune";
    show(title);
  }
  static void show(Object x) {
    System.out.println("Object");
  }
  static void show(String x) {
    System.out.println("String");
  }
}
