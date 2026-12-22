public class OrderWide {
  public static void main(String[] args) {
    try {
      lend(null);
    } catch (RuntimeException e) {
      System.out.println("other");
    } catch (NullPointerException e) {
      System.out.println("nobody");
    }
  }
  static void lend(String who) {
    System.out.println(who.length());
  }
}
