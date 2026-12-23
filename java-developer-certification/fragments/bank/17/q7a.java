public class Main {
  public static void main(String[] args) {
    show((String) null);
  }
  static void show(Object x) {
    System.out.print("Object ");
  }
  static void show(String x) {
    System.out.print("String ");
  }
  static void show(Integer x) {
    System.out.print("Integer ");
  }
}
