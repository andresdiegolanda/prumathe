public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = a;
    a = next(a);
    System.out.print(a.days + " ");
    System.out.println(b.days);
  }

  static Loan next(Loan l) {
    l = new Loan();
    l.days = 30;
    return l;
  }
}
class Loan { int days = 7; }
