import java.util.*;

public class Natural {
  record Book(String title, int pages) implements Comparable<Book> {
    @Override public int compareTo(Book other) { return Integer.compare(pages, other.pages); }
  }

  public static void main(String[] args) {
    List<Book> books = new ArrayList<>(List.of(new Book("Emma", 474), new Book("Faust", 96), new Book("Dune", 310)));
    Collections.sort(books);
    System.out.println(books.getFirst().title() + " " + Collections.max(books).title());
    System.out.println(new Book("Emma", 474).compareTo(new Book("Dune", 310)) > 0);
    System.out.println(new TreeSet<>(books).first().title() + " " + new TreeSet<>(books).ceiling(new Book("", 100)).title());
    System.out.println(new TreeSet<>(List.of(new Book("A", 1), new Book("B", 1))).size());
  }
}
