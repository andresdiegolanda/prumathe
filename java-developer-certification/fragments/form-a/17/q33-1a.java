public class Main {
  public static void main(String[] args) {
    show(7L, 7);
  }
  static void show(int a, double b) {
    System.out.print("int, double");
  }
  static void show(double a, int b) {
    System.out.print("double, int");
  }
}
