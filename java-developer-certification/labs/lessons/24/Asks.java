import java.util.HashSet;
import java.util.Set;

public class Asks {
  public static void main(String[] args) {
    Set<Book> set = new HashSet<>();
    set.add(new Book("Dune", 310));
    System.out.println("-- another Dune");
    System.out.println(set.contains(new Book("Dune", 310)));
    System.out.println("-- Emma");
    System.out.println(set.contains(new Book("Emma", 474)));
  }
}

class Book {
  String title;
  int pages;

  Book(String t, int p) {
    title = t;
    pages = p;
  }

  @Override
  public int hashCode() {
    System.out.println("hashCode of " + title);
    return pages;
  }

  @Override
  public boolean equals(Object o) {
    System.out.println("equals of " + title);
    return o instanceof Book b && b.title.equals(title) && b.pages == pages;
  }
}
