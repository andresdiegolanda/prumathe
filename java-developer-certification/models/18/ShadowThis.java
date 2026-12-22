public class ShadowThis {
  public static void main(String[] args) {
    Book book = new Book(310);
    System.out.println(book.pages);
  }
}

class Book {
  int pages;
  Book(int pages) {
    this.pages = pages;
  }
}
