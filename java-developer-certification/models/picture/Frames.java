public class Frames {
  public static void main(String[] args) {
    int pages = 310;
    Book book = new Book();
    Book other = null;
    lend(book, pages);
    System.out.println(pages);
    System.out.println(book.pages);
  }

  static void lend(Book b, int n) {
    b.pages = n;
    n = 0;
    b = null;
  }
}

class Book {
  int pages;
}
