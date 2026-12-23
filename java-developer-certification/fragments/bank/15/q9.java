public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    book.Book();
    System.out.println(book.pages);
  }
}
class Book {
  int pages = 1;
  void Book() { pages = pages + 5; }
}
