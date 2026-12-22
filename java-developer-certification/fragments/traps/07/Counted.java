public class Counted {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = a;
    a = null;
    b = new Loan();
    System.out.println(b.days);
  }
}

class Loan {
  int days = 7;
}
