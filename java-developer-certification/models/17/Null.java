public class Null {
  public static void main(String[] args) {
    show(null);
  }
  static void show(Object x) {
    System.out.println("Object");
  }
  static void show(String x) {
    System.out.println("String");
  }
}
