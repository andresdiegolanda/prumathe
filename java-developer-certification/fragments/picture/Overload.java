public class Overload {
  static void show(long n) { System.out.println("show(long)"); }
  static void show(int n) { System.out.println("show(int)"); }

  public static void main(String[] args) {
    show(310);
  }
}
