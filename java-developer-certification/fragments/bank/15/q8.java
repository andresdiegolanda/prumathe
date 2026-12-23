public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Loan {
  final int days;
  Loan(String s) { }
  Loan() { this(7); }
  Loan(long n) { this(); days = 3; }
  Loan(int d) { days = d; }
}
