public class NotInherited {
  public static void main(String[] args) {
    Lendable item = new Loan();
    System.out.println(Lendable.max());
    System.out.println(item.max());
    System.out.println(Loan.max());
    System.out.println(item.twice());
  }
}

interface Lendable {
  static int max() {
    return 30;
  }

  private int twice() {
    return 2 * max();
  }
}

class Loan implements Lendable {}
