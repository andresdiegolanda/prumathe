public class Main {
  public static void main(String[] args) {
    System.out.println(new Loan().days());
  }
}
interface Lendable {
  default int days() { return 21; }
}
interface Quick extends Lendable {
  default int days() { return 7; }
}
interface Paper { int days(); }
class Loan implements Quick, Paper {
  public int days() {
    return Lendable.super.days();
  }
}
