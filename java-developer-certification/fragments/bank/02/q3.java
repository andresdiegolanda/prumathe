public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.print(a.equals(b) + " ");
    System.out.print(a.equals(a));
  }
}

class Loan {
  int days = 14;
}
