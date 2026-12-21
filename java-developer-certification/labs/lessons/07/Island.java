public class Island {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    a.next = b;
    b.next = a;
    System.out.println(a.next.next == a);
    a = null;
    b = null;
    System.out.println(a + " " + b);
  }
}

class Loan {
  Loan next;
}
