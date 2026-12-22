public class Main {
  public static void main(String[] args) {
    Lendable item = new Loan();
    System.out.println(item.days());
  }
}
interface Lendable {
  int DAYS = 14;
  default int days() { return DAYS; }
}
interface Quick extends Lendable {
  default int days() {
    return DAYS / 2;
  }
}
class Loan implements Lendable, Quick {
}
