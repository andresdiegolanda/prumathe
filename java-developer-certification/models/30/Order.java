public class Order {
  public static void main(String[] args) {
    try {
      lend(null);
    } catch (NullPointerException e) {
      System.out.println("nobody");
    } catch (RuntimeException e) {
      System.out.println("other");
    }
  }
  static void lend(String who) {
    System.out.println(who.length());
  }
}
