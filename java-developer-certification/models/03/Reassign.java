public class Reassign {
  public static void main(String[] args) {
    Book book = new Book();
    book.pages = 310;
    swap(book);
    System.out.println(book.pages);
  }

  static void swap(Book b) {
    b = new Book();
    b.pages = 500;
  }
}
class Book {
  int pages;
}
