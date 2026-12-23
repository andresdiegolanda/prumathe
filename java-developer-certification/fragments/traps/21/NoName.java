public class NoName {
  public static void main(String[] args) {
    Rule rule = new Rule() {
      Rule() { }
      public int days() { return 7; }
    };
  }
}
interface Rule {
  int days();
}
