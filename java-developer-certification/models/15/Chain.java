public class Chain {
  public static void main(String[] args) {
    Book book = new Book("Dune");
  }
}
class Book {
  int pages = 100;
  String title;
  Book(String t) {
    this(310);
    title = t;
  }
  Book(int n) {
    pages = n;
  }
}
