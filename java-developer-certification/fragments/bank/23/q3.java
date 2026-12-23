public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item {
  static int a() { return 1; }
  int b() { return 2; }
  static int c() { return 3; }
}
class Book extends Item {
  int a() { return 4; }
  int b(int n) { return 5; }
  static int b() { return 6; }
  static int c() { return 7; }
}
