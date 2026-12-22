public class ChainLate {
  public static void main(String[] args) {
    Book book = new Book("Dune");
  }
}
class Book {
  int pages = 100;
  String title;
  Book(String t) {
    title = t;
    this(310);
  }
  Book(int n) {
    pages = n;
  }
}
