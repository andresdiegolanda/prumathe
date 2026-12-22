public class FilterThis {
  public static void main(String[] args) {
    Book book = new Book("Dune", -5);
    System.out.println(book);
  }
}

record Book(String title, int pages) {
  Book {
    if (pages < 1) {
      this.pages = 1;
    }
  }
}
