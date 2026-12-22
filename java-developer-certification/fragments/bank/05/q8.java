public class Main {
  public static void main(String[] args) {
    show(Integer.parseInt("8"));
    show(Integer.valueOf("8"));
    show(Integer.valueOf("8") + 1);
  }

  static void show(int n) {
    System.out.print("int ");
  }

  static void show(Integer n) {
    System.out.print("Integer ");
  }
}
