public class Main {
  public static void main(String[] args) {
    Book b = new Book();
    b.pages = 1;
    reset(b);
    System.out.println(b.pages);
  }

  static void reset(Book b) {
    b = new Book();
    b.pages = 2;
  }
}

class Book {
  int pages;
}
