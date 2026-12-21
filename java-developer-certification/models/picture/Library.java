public class Library {
  static int loans;

  public static void main(String[] args) {
    int pages = 310;
    String title = "Dune";
    Integer copies = 3;
    Book book = new Book();
    book.title = title;
    int[] days = new int[3];
    days[0] = 21;
    lend(book, pages);
    System.out.println(book.pages);
    System.out.println(loans);
  }

  static void lend(Book b, int n) {
    b.pages = n;
    loans = loans + 1;
  }
}

class Book {
  String title;
  int pages;
}
