public class VarargsLast {
  public static void main(String[] args) {
    show(5);
  }
  static void show(int... x) {
    System.out.print("int... ");
  }
  static void show(Object x) {
    System.out.print("Object ");
  }
}
