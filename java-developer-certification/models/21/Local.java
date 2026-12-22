public class Local {
  public static void main(String[] args) {
    int days = 14;
    class Rule {
      public int twice() {
        return days * 2;
      }
    }
    Rule rule = new Rule();
    System.out.println(rule.twice());
  }
}
