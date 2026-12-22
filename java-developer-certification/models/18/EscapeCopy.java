public class EscapeCopy {
  public static void main(String[] args) {
    int[] days = {14, 21};
    Loan loan = new Loan(days);
    days[0] = 0;
    System.out.println(loan.first());
  }
}
class Loan {
  private final int[] days;
  Loan(int[] d) {
    days = d.clone();
  }
  int first() { return days[0]; }
}
