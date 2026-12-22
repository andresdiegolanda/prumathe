public class Main {
  public static void main(String[] args) {
    short pages = 310;
    show(pages);
  }

  static void show(Short x) {
    System.out.println("Short");
  }

  static void show(int... x) {
    System.out.println("int...");
  }

  static void show(double x) {
    System.out.println("double");
  }
}
