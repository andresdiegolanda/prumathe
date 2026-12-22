public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    loan.extend(7);
    System.out.println(loan.days);
  }
}

class Loan {
  int days = 14;

  void extend(int days) {
    days = days + this.days;
  }
}
