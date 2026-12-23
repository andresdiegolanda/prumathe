public class Main {
  public static void main(String[] args) {
    Loan[] all = new Loan[2];
    System.out.println(all[0].max());
  }
}
class Loan {
  static int max = 3;
  int days = 14;
  static int max() { return max; }
}
