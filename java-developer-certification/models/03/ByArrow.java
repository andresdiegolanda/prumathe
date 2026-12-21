public class ByArrow {
  public static void main(String[] args) {
    Book book = new Book();
    book.pages = 310;
    grow(book);
    System.out.println(book.pages);
  }

  static void grow(Book b) {
    b.pages = b.pages + 90;
  }
}

class Book {
  int pages;
}
