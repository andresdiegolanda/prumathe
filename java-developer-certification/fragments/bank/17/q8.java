public class Main {
  public static void main(String[] args) {
    show(null);
  }
  static void show(Object x) {
    System.out.print("Object ");
  }
  static void show(Number x) {
    System.out.print("Number ");
  }
  static void show(Integer x) {
    System.out.print("Integer ");
  }
}
