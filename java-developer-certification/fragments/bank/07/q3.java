public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    Loan c = new Loan();
    a.next = b;
    b.next = c;
    c.next = a;
    a = null;
    c = null;
    System.out.println(b.next.next.days);
  }
}

class Loan { Loan next; int days; }
