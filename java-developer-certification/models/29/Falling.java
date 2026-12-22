public class Falling {
  public static void main(String[] args) {
    try {
      lend();
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
    }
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
