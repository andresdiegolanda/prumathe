public class ShapeThrows {
  public static void main(String[] args) {
    Rule rule = b -> thick(b);
    Book book = new Book();
    System.out.println(rule.ok(book));
  }
  static boolean thick(Book b)
      throws Exception {
    return b.pages > 300;
  }
}
interface Rule { boolean ok(Book b); }
class Book {
  int pages = 310;
}
