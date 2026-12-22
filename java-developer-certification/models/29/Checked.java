public class Checked {
  public static void main(String[] args) {
    try {
      lend(45);
    } catch (LateException e) {
      System.out.println("late");
    }
  }
  static void lend(int days)
      throws LateException {
    if (days > 30)
      throw new LateException();
  }
}
class LateException extends Exception {}
