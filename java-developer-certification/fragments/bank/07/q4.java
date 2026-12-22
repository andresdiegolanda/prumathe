public class Main {
  public static void main(String[] args) {
    Loan x = new Loan();
    Loan y = new Loan();
    x.next = y;
    y.next = x;
    Loan z = x;
    x = null;
    y = null;
    System.out.println(z.next.days);
    z = null;
  }
}

class Loan { Loan next; int days; }
