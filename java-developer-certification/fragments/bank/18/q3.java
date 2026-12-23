public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan(14);
    System.out.print(loan.days + " ");
    loan.set(21);
    System.out.println(loan.days);
  }
}
class Loan {
  int days = 7;
  Loan(int days) { days = days; }
  void set(int d) { days = d; }
}
