public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.pages);
  }
}

class Book {
  int pages;

  Book(int n) {
    pages = n;
  }

  void Book() {
    pages = 310;
  }
}
