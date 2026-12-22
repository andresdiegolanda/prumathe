public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    renew(loan);
    System.out.println(loan.days);
  }

  static void renew(Loan l) {
    l.days = l.days + 7;
    l = new Loan();
    l.days = 30;
  }
}

class Loan {
  int days = 14;
}
