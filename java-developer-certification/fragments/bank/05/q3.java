public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    System.out.println(loan.days);
    loan.days++;
    System.out.println(loan.days);
  }
}

class Loan {
  Integer days;
}
