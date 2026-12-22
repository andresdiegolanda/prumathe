public class CheckedNever {
  public static void main(String[] args) {
    try {
      lend(45);
    } catch (LateException e) {
      System.out.println("late");
    }
  }
  static void lend(int days) {
    if (days > 30)
      System.out.println("no");
  }
}
class LateException extends Exception {}
