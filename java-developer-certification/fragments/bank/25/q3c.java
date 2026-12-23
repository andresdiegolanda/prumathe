public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
interface Rule {
  int days();
}
class Loan implements Rule {
  public final int days() { return 7; }
}
