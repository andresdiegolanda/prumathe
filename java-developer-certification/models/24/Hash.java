import java.util.HashSet;
public class Hash {
  public static void main(String[] args) {
    var set = new HashSet<Book>();
    Book a = new Book(), b = new Book();
    set.add(a);
    System.out.println(set.contains(b));
  }
}
class Book {
  int pages = 310;
  public int hashCode() { return pages; }
  public boolean equals(Object o) {
    return o instanceof Book k
        && k.pages == pages;
  }
}
