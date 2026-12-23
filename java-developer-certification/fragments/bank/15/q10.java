public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.print(loan.days + " ");
    System.out.println(loan.fee);
  }
}
class Loan {
  int days = read();
  int fee = 5;
  int read() { return fee; }
}
