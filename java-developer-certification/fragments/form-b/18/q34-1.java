public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = a.extend(7);
    b.extend(1);
    System.out.print(a.n() + " " + b.n());
  }
}
class Loan {
  private int n = 14;
  int n() { return n; }
  Loan extend(int days) {
    Loan next = new Loan();
    next.n = n + days;
    return next;
  }
}
