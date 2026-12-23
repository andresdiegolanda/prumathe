public class Main {
  public static void main(String[] args) {
    try { open(0); }
    catch (ArithmeticException e) {
      int n = e.getSuppressed().length;
      System.out.println("a" + n);
    } catch (IllegalStateException e) {
      System.out.println("b");
    }
  }
  static void open(int n) {
    try {
      throw new IllegalStateException();
    } finally { n = 5 / n; }
  }
}
