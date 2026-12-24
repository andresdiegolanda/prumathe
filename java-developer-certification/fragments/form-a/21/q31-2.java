public class Main {
  public static void main(String[] args) {
    int days = 7;
    class Loan {
      int cost() { return days * fee; }
    }
    record Rule(int n) {
      int cost() { return n * fee; }
      int late() { return n + days; }
    }
    System.out.println(new Loan().cost());
  }
  static int fee = 2;
}
