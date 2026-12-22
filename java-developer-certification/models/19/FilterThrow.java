public class FilterThrow {
  public static void main(String[] args) {
    Book book = new Book("Dune", -5);
    System.out.println(book);
  }
}

record Book(String title, int pages) {
  Book {
    if (pages < 1)
      throw new
        IllegalArgumentException("pages");
  }
}
