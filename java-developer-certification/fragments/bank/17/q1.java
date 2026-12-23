public class Main {
  public static void main(String[] args) {
    Integer n = 5;
    show(n);
  }
  static void show(long x) {
    System.out.print("long ");
  }
  static void show(Object x) {
    System.out.print("Object ");
  }
  static void show(int... x) {
    System.out.print("int... ");
  }
}
