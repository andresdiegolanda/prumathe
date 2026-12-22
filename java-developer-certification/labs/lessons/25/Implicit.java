public class Implicit {
  public static void main(String[] args) {
    System.out.println(Lendable.DAYS);
    Lendable.DAYS = 21;
  }
}

interface Lendable {
  int DAYS = 14;

  int days();
}

class Loan implements Lendable {
  int days() {
    return DAYS;
  }
}
