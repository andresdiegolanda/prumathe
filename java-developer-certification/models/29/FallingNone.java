public class FallingNone {
  public static void main(String[] args) {
    lend();
    System.out.println("open");
  }
  static void lend() {
    check(45);
    System.out.println("lent");
  }
  static void check(int days) {
    throw new RuntimeException("late");
  }
}
