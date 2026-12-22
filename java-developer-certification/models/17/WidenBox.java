public class WidenBox {
  public static void main(String[] args) {
    Integer n = 5;
    show(n);
  }
  static void show(long x) {
    System.out.println("long");
  }
  static void show(Integer x) {
    System.out.println("Integer");
  }
  static void show(Object x) {
    System.out.println("Object");
  }
}
