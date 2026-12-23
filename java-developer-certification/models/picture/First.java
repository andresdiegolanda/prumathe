public class First {
  public static void main(String[] args) {
    Loan loan = null;
    loan = new Loan();
    System.out.println(Loan.count);
  }
}
class Loan {
  static Loan first = new Loan(7);
  static int count = 5;
  int days = 14;
  { days = 10; }
  Loan() {
    this(21);
  }
  Loan(int d) {
    days = d;
    count++;
  }
}
