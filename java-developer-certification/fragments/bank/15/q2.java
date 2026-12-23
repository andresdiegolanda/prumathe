public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.days);
  }
}
class Loan {
  int days = 7;
  Loan() { days = days + fee; }
  { fee = 3; }
  int fee = 5;
}
