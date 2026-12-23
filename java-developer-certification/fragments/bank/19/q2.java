public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.days());
  }
}
record Loan(int days) {
  Loan { days = days * 2; }
  Loan() { this(7); }
}
