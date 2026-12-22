public class NoGet {
  public static void main(String[] args) {
    Book book = new Book("Dune", 310);
    System.out.println(book.getTitle());
    book.pages = 500;
  }
}

record Book(String title, int pages) {}
