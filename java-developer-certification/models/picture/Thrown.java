public class Thrown {
  public static void main(String[] args) {
    try {
      lend(45);
    } catch (ArithmeticException e) {
      System.out.println("sum");
    } catch (RuntimeException e) {
      System.out.println("caught");
    }
  }
  static void lend(int days) {
    check(days);
    System.out.println("lent");
  }
  static void check(int days) {
    Late late = new Late();
    throw late;
  }
}
class Late extends RuntimeException { }
