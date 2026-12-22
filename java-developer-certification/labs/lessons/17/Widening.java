public class Widening {
  public static void main(String[] args) {
    byte b = 1;
    char c = 'a';
    long l = 1;
    show(b);
    show(c);
    show(l);
    show(1.5f);
  }

  static void show(int x) {
    System.out.println("int " + x);
  }

  static void show(double x) {
    System.out.println("double " + x);
  }

  static void show(Long x) {
    System.out.println("Long " + x);
  }
}
