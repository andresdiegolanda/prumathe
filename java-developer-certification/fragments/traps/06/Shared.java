public class Shared {
  public static void main(String[] args) {
    Loan[] a = {new Loan()};
    Loan[] b = a.clone();
    b[0].days = 30;
    System.out.println(a[0].days);
  }
}

class Loan {
  int days = 7;
}
