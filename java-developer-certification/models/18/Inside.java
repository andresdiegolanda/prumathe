import java.util.ArrayList;
public class Inside {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    shelf.add("Dune");
    System.out.println(shelf.changes());
  }
}

class Shelf extends ArrayList<String> {
  private int room = 7;
  int changes() {
    return modCount;
  }
}
