public class NotPublic {
  public static void main(String[] args) {
    Rule rule = new Loan();
  }
}
interface Rule {
  int days();
}
class Loan implements Rule {
  int days() { return 14; }
}
