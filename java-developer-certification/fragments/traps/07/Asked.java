public class Asked {
  public static void main(String[] args) {
    Loan loan = new Loan();
    loan = null;
    System.gc();
    System.out.println("asked");
  }
}

class Loan {
  int days = 7;
}
