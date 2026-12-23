public class Main {
  public static void main(String[] args) {
    Book book = new Book(5) {
      { pages = pages * 2; }
    };
    System.out.println(book.pages);
  }
}
class Book {
  int pages;
  Book(int n) { pages = n; }
}
