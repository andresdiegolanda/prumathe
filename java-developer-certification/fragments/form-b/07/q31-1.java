public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    Book other = renew(book);
    int all = book.pages + other.pages;
    System.out.println(all);
  }
  static Book renew(Book b) {
    b = new Book();
    b = new Book();
    return b;
  }
}
class Book {
  int pages;
}
