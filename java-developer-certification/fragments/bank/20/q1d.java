public class Main {
  public static void main(String[] args) {
    System.out.println(Kind.BOOK);
  }
}
enum Kind {
  BOOK(21), MAP(7);
  protected Kind(int d) { }
}
