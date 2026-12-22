import java.util.*;

public class NoOrder {
  record Book(String title) {}

  public static void main(String[] args) {
    List<Book> books = new ArrayList<>(List.of(new Book("Emma"), new Book("Dune")));
    Collections.sort(books);
    books.sort(Comparator.naturalOrder());
    books.sort(Comparator.comparing(b -> b.title()).reversed());
  }
}
