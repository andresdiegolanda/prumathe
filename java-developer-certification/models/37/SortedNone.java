import java.util.*;

public class SortedNone {
  public static void main(String[] args) {
    var shelf = new TreeSet<Book>();
    var emma = new Book("Emma");
    shelf.add(emma);
    System.out.println(shelf);
  }
}
record Book(String title) {}
