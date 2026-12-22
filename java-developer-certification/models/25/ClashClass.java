public class ClashClass {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.days());
  }
}
class Paper {
  public int days() { return 21; }
}
interface Online {
  default int days() { return 7; }
}
class Loan extends Paper
    implements Online {
}
