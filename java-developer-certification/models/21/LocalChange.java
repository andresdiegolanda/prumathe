public class LocalChange {
  public static void main(String[] args) {
    int days = 14;
    class Rule {
      public int twice() {
        return days * 2;
      }
    }
    Rule rule = new Rule();
    days = 21;
    System.out.println(rule.twice());
  }
}
