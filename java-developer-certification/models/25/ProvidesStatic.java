public class ProvidesStatic {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.end());
    System.out.println(loan.max());
  }
}
interface Lendable {
  int days();
  default int end() { return days() + 1; }
  static int max() { return 30; }
}
class Loan implements Lendable {
  public int days() { return 14; }
}
