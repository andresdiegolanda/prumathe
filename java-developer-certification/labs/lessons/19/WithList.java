import java.util.ArrayList;
import java.util.List;

public class WithList {
  public static void main(String[] args) {
    List<String> titles = new ArrayList<>(List.of("Dune"));
    Shelf shelf = new Shelf(titles);
    Safe safe = new Safe(titles);
    titles.add("Emma");
    System.out.println(shelf + " " + safe);
  }
}

record Shelf(List<String> titles) {}

record Safe(List<String> titles) {
  Safe {
    titles = List.copyOf(titles);
  }
}
