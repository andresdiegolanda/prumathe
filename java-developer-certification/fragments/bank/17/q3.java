public class Main {
  public static void main(String[] args) {
    show(1, 2);
  }
  static void show(int a, int... b) {
    System.out.print("int, int...");
  }
  static void show(Integer a, Integer b) {
    System.out.print("Integer, Integer");
  }
}
