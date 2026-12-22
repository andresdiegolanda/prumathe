public class WidenDouble {
  public static void main(String[] args) {
    double n = 5;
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
