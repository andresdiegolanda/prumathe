public class Main {
  public static void main(String[] args) {
    boolean x = t(1) || f(2) && t(3);
    System.out.println();
    boolean y = t(4) | f(5) && t(6);
    System.out.println();
  }

  static boolean t(int n) {
    System.out.print(n);
    return true;
  }

  static boolean f(int n) {
    return !t(n);
  }
}
