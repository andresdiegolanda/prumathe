public class OnlyAMethod {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.pages);
  }
}
class Book {
  int pages;
  void Book() { pages = 310; }
}
