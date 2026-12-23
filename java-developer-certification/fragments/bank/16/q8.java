public class Main {
  public static void main(String[] args) {
    System.out.println(Loan.count);
  }
}
class Loan {
  static Loan first = new Loan();
  static int count = 5;
  Loan() { count++; }
}
