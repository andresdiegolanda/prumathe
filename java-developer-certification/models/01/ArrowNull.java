public class ArrowNull {
  public static void main(String[] args) {
    int pages = 310;
    Book book = new Book();
    book.pages = pages;
    System.out.println(book.title);
  }
}

class Book {
  String title;
  int pages;
}
