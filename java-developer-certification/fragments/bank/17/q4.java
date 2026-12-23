public class Main {
  public static void main(String[] args) {
    int[] a = {1};
    show(a);
    show(1);
  }
  static void show(int... x) {
    System.out.print("int... ");
  }
  static void show(long x) {
    System.out.print("long ");
  }
}
