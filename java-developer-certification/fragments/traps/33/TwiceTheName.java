public class TwiceTheName {
  public static void main(String[] args) {
    int days = 7;
    Rule rule = days -> days > 9;
  }
}
interface Rule {
  boolean ok(int n);
}
