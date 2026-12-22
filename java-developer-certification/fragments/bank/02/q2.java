public class Main {
  public static void main(String[] args) {
    Loan x = new Loan();
    Loan y = new Loan();
    String said = x == y ? "one" : "two";
    x = y;
    said += x == y ? " one" : " two";
    System.out.println(said);
  }
}

class Loan {
  int days = 7;
}
