public class Main {
  public static void main(String[] args) {
    System.out.print("m ");
    new Loan();
  }
}
class Loan {
  static Loan first = new Loan();
  static { System.out.print("s "); }
  { System.out.print("i "); }
  Loan() { System.out.print("c "); }
}
