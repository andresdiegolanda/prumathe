public class FallingLend {
  public static void main(String[] args) {
    lend();
    System.out.println("open");
  }
  static void lend() {
    try {
      check(45);
      System.out.println("lent");
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
    }
  }
  static void check(int days) {
    throw new RuntimeException("late");
  }
}
