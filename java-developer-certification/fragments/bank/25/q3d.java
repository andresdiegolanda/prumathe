public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
interface Rule {
  int days();
}
class Loan implements Rule {
  protected final int days() { return 7; }
}
