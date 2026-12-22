public class NotPublic {
  enum Kind {
    BOOK(21);

    final int days;

    public Kind(int d) {
      days = d;
    }
  }

  public static void main(String[] args) {
    System.out.println(Kind.BOOK.days);
  }
}
