public class Carries {
  public static void main(String[] args) {
    try {
      throw new Late(15);
    } catch (Late e) {
      System.out.println(e.getMessage());
      System.out.println(e.days);
    }
  }
}
class Late extends RuntimeException {
  int days;
  Late(int days) {
    super("late");
    this.days = days;
  }
}
