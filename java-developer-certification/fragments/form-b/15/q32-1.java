public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan("Dune");
    System.out.println(loan.days);
  }
}
class Loan {
  int days = 14;
  Loan(String title) { days = 3; }
  Loan() { this(7); }
  Loan(int d) { this(); days = d; }
}
