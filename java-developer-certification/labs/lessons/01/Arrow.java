public class Arrow {
  public static void main(String[] args) {
    int pages = 310;
    Book book = new Book();
    book.pages = pages;
    book.title = "Dune";
    System.out.println(book.pages + " " + book.title);
  }
}

class Book {
  String title;
  int pages;
}
