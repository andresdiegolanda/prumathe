public class CheckedRuntime {
  public static void main(String[] args) {
    lend(45);
    System.out.println("open");
  }
  static void lend(int days) {
    if (days > 30)
      throw new LateException();
  }
}
class LateException
    extends RuntimeException {}
