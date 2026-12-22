public class OrderBoth {
  public static void main(String[] args) {
    try {
      lend(null);
    } catch (NullPointerException
        | RuntimeException e) {
      System.out.println("one of two");
    }
  }
  static void lend(String who) {
    System.out.println(who.length());
  }
}
