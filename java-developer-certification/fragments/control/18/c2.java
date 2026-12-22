public class Main {
  public static void main(String[] args) {
    int[] days = {14, 21};
    Loan loan = new Loan(days);
    days[0] = 1;
    loan.days()[1] = 2;
    int[] d = loan.days();
    System.out.println(d[0] + " " + d[1]);
  }
}

final class Loan {
  private final int[] days;

  Loan(int[] d) {
    days = d.clone();
  }

  int[] days() {
    return days;
  }
}
