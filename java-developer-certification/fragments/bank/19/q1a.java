public class Main {
  public static void main(String[] args) {
    Book book = new Book(-5);
    System.out.println(book.pages());
  }
}
record Book(int pages) {
  Book {
    if (pages < 1) this.pages = 1;
  }
}
