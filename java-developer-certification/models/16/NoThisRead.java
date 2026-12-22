public class NoThisRead {
  public static void main(String[] args) {
    Book book = new Book();
    book.grow(310);
    book = null;
    System.out.println(book.days());
  }
}
class Book {
  static int days = 14;
  int pages;
  void grow(int n) { pages += n; }
  static int days() {
    return days + pages;
  }
}
