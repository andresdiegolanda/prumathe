public class Shared {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.println(a.count);
    System.out.println(b.count);
  }
}

class Loan {
  static int count;
  int id;
  Loan() {
    id = ++count;
  }
}
