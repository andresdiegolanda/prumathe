public class Island {
  public static void main(String[] args) {
    Loan x = new Loan();
    Loan y = new Loan();
    x.next = y;
    y.next = x;
    x = null;
    y = null;
    System.out.println("done");
  }
}

class Loan {
  Loan next;
}
