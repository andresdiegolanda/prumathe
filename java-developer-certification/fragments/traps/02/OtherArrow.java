public class OtherArrow {
  public static void main(String[] args) {
    Loan mine = new Loan();
    Loan yours = mine;
    yours.days = 30;
    System.out.println(mine.days);
  }
}

class Loan {
  int days = 7;
}
