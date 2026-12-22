public class SameContent {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.println(a == b);
  }
}

class Loan {
  int days = 7;
}
