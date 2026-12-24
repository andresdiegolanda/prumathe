public class Main {
  public static void main(String[] args) {
    show('a', 7L);
  }
  static void show(int a, double b) {
    System.out.print("int, double");
  }
  static void show(double a, int b) {
    System.out.print("double, int");
  }
}
