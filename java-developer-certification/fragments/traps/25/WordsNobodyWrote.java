public class WordsNobodyWrote {
  public static void main(String[] args) {
    Rule.DAYS = 21;
    System.out.println(Rule.DAYS);
  }
}
interface Rule {
  int DAYS = 14;
}
