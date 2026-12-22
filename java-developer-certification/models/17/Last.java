public class Last {
  public static void main(String[] args) {
    int n = 5;
    show(n);
  }
  static void show(int... x) {
    System.out.println("int...");
  }
  static void show(Long x) {
    System.out.println("Long");
  }
  static void show(Object x) {
    System.out.println("Object");
  }
}
