public class Change {
  public static void main(String[] args) {
    Loan loan = new Loan();
    renew(loan);
    System.out.println(loan.days);
  }

  static void renew(Loan l) {
    l.days = l.days + 14;
  }
}

class Loan {
  int days = 7;
}
