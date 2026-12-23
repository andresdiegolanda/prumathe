public class Main {
  public static void main(String[] args) {
    Book book = new Book(-5);
    System.out.println(book.pages());
  }
}
record Book(int pages) {
  Book {
    pages = 1; return;
  }
}
