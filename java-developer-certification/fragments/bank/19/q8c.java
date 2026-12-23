public class Main {
  public static void main(String[] args) {
    int[] days = {14};
    Loan loan = new Loan(days);
    days[0] = 7;
    System.out.println(loan.days()[0]);
  }
}
record Loan(int[] days) {
  Loan(int[] days) { this.days = days; }
}
