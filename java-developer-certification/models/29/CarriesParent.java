public class CarriesParent {
  public static void main(String[] args) {
    try {
      throw new Late(15);
    } catch (RuntimeException e) {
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
