public class Chained {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.title + ", " + loan.days);
  }
}

class Loan {
  String title;
  int days;

  Loan() {
    this("no title");
    System.out.println("Loan()");
  }

  Loan(String t) {
    this(t, 14);
    System.out.println("Loan(String)");
  }

  Loan(String t, int d) {
    title = t;
    days = d;
    System.out.println("Loan(String, int)");
  }
}
