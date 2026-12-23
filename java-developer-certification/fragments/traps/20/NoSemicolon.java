public class NoSemicolon {
  public static void main(String[] args) {
    System.out.println(Kind.BOOK);
  }
}
enum Kind {
  BOOK, MAP
  int days() { return 7; }
}
