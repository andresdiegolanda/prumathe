import java.util.*;
public class NobodyCompares {
  public static void main(String[] args) {
    var shelf = new TreeSet<Book>();
    var dune = new Book("Dune");
    shelf.add(dune);
  }
}
record Book(String title) { }
