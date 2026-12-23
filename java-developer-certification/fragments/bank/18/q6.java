import java.util.*;
public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    shelf.books().add("Emma");
    int n = shelf.books().size();
    System.out.println(n);
  }
}
class Shelf {
  private final List<String> books
      = new ArrayList<>(List.of("Dune"));
  List<String> books() { return books; }
}
