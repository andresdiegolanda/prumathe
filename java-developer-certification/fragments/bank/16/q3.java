public class Main {
  public static void main(String[] args) {
    Loan a = new Loan();
    Loan b = new Loan();
    System.out.print(a.id + " " + b.id);
    System.out.println(" " + b.uses);
  }
}
class Loan {
  static int count;
  int id = ++count;
  int uses;
  Loan() { uses++; }
}
