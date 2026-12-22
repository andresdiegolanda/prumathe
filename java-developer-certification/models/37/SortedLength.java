import java.util.*;
import static java.util.Comparator.*;

public class SortedLength {
  public static void main(String[] args) {
    var shelf = new TreeSet<String>(
        comparing(String::length));
    shelf.add("Emma");
    shelf.add("Faust");
    shelf.add("Dune");
    System.out.println(shelf);
  }
}
