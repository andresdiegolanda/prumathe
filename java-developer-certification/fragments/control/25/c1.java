public class Main {
  public static void main(String[] args) {
    Online loan = new Loan();
    System.out.println(loan.days());
  }
}

interface Online {
  default int days() { return 7; }
}

class Base {
  public int days() { return 21; }
}

class Loan extends Base
    implements Online {
}
