public class ItselfAgain {
  public static void main(String[] args) {
    Loan loan = new Loan(14);
    System.out.println(loan.days);
  }
}
class Loan {
  int days = 7;
  Loan(int days) { days = days; }
}
