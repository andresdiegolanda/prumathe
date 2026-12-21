public class Replace {
  public static void main(String[] args) {
    Loan loan = new Loan();
    replace(loan);
    System.out.println(loan.days);
  }

  static void replace(Loan l) {
    l = new Loan();
    l.days = 30;
  }
}

class Loan {
  int days = 7;
}
