import java.util.*;
public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    shelf.books().clear();
    System.out.println(shelf.size());
  }
}
class Shelf {
  private final List<String> books
      = new ArrayList<>(List.of("Dune"));
  int size() { return books.size(); }
  List<String> books() {
    final var b = books; return b;
  }
}
