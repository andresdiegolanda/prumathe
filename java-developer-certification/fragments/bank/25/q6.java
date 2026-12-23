public class Main {
  public static void main(String[] args) {
    System.out.println(new Loan().days());
  }
}
interface Rule {
  default int days() { return 7; }
}
abstract class Base {
  public abstract int days();
}
class Loan extends Base implements Rule {
}
