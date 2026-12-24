public class Main {
  public static void main(String[] args) {
    short s = 5;
    show(s + 1);
    show(s += 1);
    show(s++);
  }
  static void show(short x) {
    System.out.print("short ");
  }
  static void show(int x) {
    System.out.print("int ");
  }
}
