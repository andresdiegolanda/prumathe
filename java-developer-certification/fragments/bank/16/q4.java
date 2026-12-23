public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    Loan.add(a);
    Loan.add(b);
    System.out.println(a.total);
  }
}
class Loan {
  static int total;
  static void add(Loan x) {
    x.total += 5;
    total++;
  }
}
