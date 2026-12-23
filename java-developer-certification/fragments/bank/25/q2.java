public class Main {
  public static void main(String[] args) {
    Paper loan = new Loan();
    System.out.println(loan.MAX);
    System.out.println(Online.MAX);
    System.out.println(Loan.MAX);
  }
}
interface Paper { int MAX = 3; }
interface Online { int MAX = 5; }
class Loan implements Paper, Online {
  int both() { return Paper.MAX; }
}
