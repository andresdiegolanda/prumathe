public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.print(loan.fee + " ");
    System.out.println(loan.closed);
  }
}

class Loan {
  double fee;
  boolean closed;
}
