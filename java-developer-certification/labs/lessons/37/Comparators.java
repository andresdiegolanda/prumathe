import java.util.*;

public class Comparators {
  record Book(String title, int pages) {}

  public static void main(String[] args) {
    List<Book> books = new ArrayList<>(List.of(new Book("Faust", 96), new Book("Emma", 474), new Book("Dune", 474)));
    show(books, Comparator.comparing(Book::title));
    show(books, Comparator.comparingInt(Book::pages));
    show(books, Comparator.comparingInt(Book::pages).reversed());
    show(books, Comparator.comparingInt(Book::pages).reversed().thenComparing(Book::title));
    show(books, Comparator.comparingInt(Book::pages).thenComparing(Book::title).reversed());
  }

  static void show(List<Book> books, Comparator<Book> order) {
    books.sort(order);
    for (Book b : books) System.out.print(b.title() + " ");
    System.out.println();
  }
}
