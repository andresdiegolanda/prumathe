import java.util.*;
public class HandedOut {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    shelf.books().clear();
    int n = shelf.books().size();
    System.out.println(n);
  }
}
class Shelf {
  private final List<String> books
      = new ArrayList<>(List.of("Dune"));
  List<String> books() { return books; }
}
