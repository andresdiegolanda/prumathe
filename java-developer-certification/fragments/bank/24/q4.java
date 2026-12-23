import java.util.*;
public class Main {
  public static void main(String[] args) {
    var set = new HashSet<Book>();
    Book a = new Book();
    Book b = new Book();
    set.add(a);
    set.add(b);
    set.add(a);
    System.out.println(set.size());
  }
}
class Book {
  public int hashCode() { return 7; }
}
