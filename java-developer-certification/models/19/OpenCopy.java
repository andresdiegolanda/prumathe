public class OpenCopy {
  public static void main(String[] args) {
    int[] days = {14, 21};
    Loan loan = new Loan("Dune", days);
    days[0] = 0;
    System.out.println(loan.days()[0]);
  }
}

record Loan(String title, int[] days) {
  Loan {
    days = days.clone();
  }
}
