public class NotPublic {
  public static void main(String[] args) {
    System.out.println(Kind.BOOK);
  }
}
enum Kind {
  BOOK(21);
  public Kind(int days) { }
}
