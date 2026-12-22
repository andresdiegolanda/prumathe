public class OrderMulti {
  public static void main(String[] args) {
    try {
      lend(null);
    } catch (NullPointerException
        | ArithmeticException e) {
      System.out.println("one of two");
    }
  }
  static void lend(String who) {
    System.out.println(who.length());
  }
}
