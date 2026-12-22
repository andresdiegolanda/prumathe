public class Anonymous {
  public static void main(String[] args) {
    int days = 14;
    Rule rule = new Rule() {
      public int twice() {
        return days * 2;
      }
    };
    System.out.println(rule.twice());
  }
}

interface Rule {
  int twice();
}
