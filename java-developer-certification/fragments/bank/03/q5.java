public class Main {
  static Book kept = new Book();

  public static void main(String[] args) {
    Book book = kept;
    mark(book);
    System.out.println(book == null);
    System.out.println(book.pages);
  }

  static void mark(Book b) {
    System.out.println(b == kept);
    b.pages = 96;
    b = null;
  }
}
class Book { int pages; }
