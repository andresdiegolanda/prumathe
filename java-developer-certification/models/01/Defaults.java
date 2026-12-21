public class Defaults {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.pages);
    System.out.println(book.title);
  }
}

class Book {
  String title;
  int pages;
}
