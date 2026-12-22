public class Tree {
  public static void main(String[] args) {
    System.out.println(Item.class.isSealed() + " " + Item.class.getPermittedSubclasses().length);
    System.out.println(Map.class.isSealed() + " " + (Map.class.getPermittedSubclasses() == null));
    Item[] items = {new Book(310), Kind.POSTER, new CityMap()};
    for (Item item : items) System.out.println(item.days());
  }
}

sealed interface Item permits Book, Kind, Map {
  default int days() {
    return 21;
  }
}

record Book(int pages) implements Item {}

enum Kind implements Item {
  POSTER,
  DISC;

  public int days() {
    return 7;
  }
}

non-sealed class Map implements Item {}

class CityMap extends Map {
  public int days() {
    return 3;
  }
}
