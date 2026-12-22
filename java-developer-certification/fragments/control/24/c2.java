import java.util.HashSet;
public class Main {
  public static void main(String[] args) {
    Book a = new Book(310);
    Book b = new Book(500);
    Book c = new Book(310);
    var set = new HashSet<Book>();
    set.add(a); set.add(b); set.add(c);
    System.out.println(set.size());
  }
}
class Book {
  int pages;
  Book(int p) { pages = p; }
  public int hashCode() { return 1; }
  public boolean equals(Object o) {
    return o instanceof Book k
        && k.pages == pages;
  }
}
