public class ThisLate {
  public static void main(String[] args) {
    Book book = new Book();
  }
}
class Book {
  int pages;
  Book() {
    pages = 1;
    this(310);
  }
  Book(int n) { pages = n; }
}
