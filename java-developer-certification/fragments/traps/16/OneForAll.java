public class OneForAll {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.println(a.count);
  }
}
class Loan {
  static int count;
  Loan() { count++; }
}
