public class EscapeOut {
  public static void main(String[] args) {
    int[] days = {14, 21};
    Loan loan = new Loan(days);
    int[] out = loan.days();
    out[0] = 0;
    System.out.println(loan.days()[0]);
  }
}
class Loan {
  private final int[] days;
  Loan(int[] d) {
    days = d.clone();
  }
  int[] days() { return days; }
}
