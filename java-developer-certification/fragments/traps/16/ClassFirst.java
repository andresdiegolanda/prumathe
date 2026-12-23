public class ClassFirst {
  public static void main(String[] args) {
    new Loan();
    new Loan();
    System.out.println();
  }
}
class Loan {
  Loan() { System.out.print("c"); }
  { System.out.print("i"); }
  static { System.out.print("s"); }
}
