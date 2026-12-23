public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.both());
  }
}
interface Rule {
  default int days() { return 7; }
}
class Base {
  public int days() { return 21; }
}
class Loan extends Base implements Rule {
  int both() {
    return days() + Rule.super.days();
  }
}
