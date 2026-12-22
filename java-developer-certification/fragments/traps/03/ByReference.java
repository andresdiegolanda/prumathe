public class ByReference {
  public static void main(String[] args) {
    Book book = new Book();
    lose(book);
    System.out.println(book == null);
  }

  static void lose(Book b) {
    b = null;
  }
}

class Book {
  int pages;
}
