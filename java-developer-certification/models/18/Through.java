import java.util.ArrayList;
public class Through {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    shelf.add("Dune");
    System.out.println(shelf.of(shelf));
  }
}

class Shelf extends ArrayList<String> {
  private int room = 7;
  int of(ArrayList<String> list) {
    return list.modCount;
  }
}
