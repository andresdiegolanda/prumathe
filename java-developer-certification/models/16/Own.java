public class Own {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.println(a.count);
    System.out.println(b.count);
  }
}

class Loan {
  int count;
  int id;
  Loan() {
    id = ++count;
  }
}
