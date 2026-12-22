public class ClashOwn {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.days());
  }
}
interface Paper {
  default int days() { return 21; }
}
interface Online {
  default int days() { return 7; }
}
class Loan implements Paper, Online {
  public int days() {
    return Paper.super.days(); }
}
