import java.util.*;
import java.util.stream.*;

public class Groups {
  record Book(String title, String genre, int pages) {}

  public static void main(String[] args) {
    List<Book> books = List.of(new Book("Emma", "novel", 474), new Book("Faust", "drama", 96), new Book("Dune", "novel", 412));
    show(books.stream().collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.counting())));
    show(books.stream().collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.mapping(Book::title, Collectors.toList()))));
    show(books.stream().collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.averagingInt(Book::pages))));
    show(books.stream().collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.mapping(Book::title, Collectors.joining("+")))));
    show(books.stream().collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.filtering(b -> b.pages() > 100, Collectors.counting()))));
  }

  static void show(Object result) { System.out.println(result); }
}
