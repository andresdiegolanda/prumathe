public class Main {
  public static void main(String[] args) {
    int pages = 96;
    Book book = new Book();
    book.pages = pages;
    pages = 310;
    int old = book.pages;
    book.pages = old + 4;
    System.out.println(pages + " " + old);
    System.out.println(book.pages);
  }
}

class Book {
  int pages;
}
