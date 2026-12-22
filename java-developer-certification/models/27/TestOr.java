public class TestOr {
  public static void main(String[] args) {
    Item item = new Book();
    if (item instanceof Book b
        || b.pages > 300)
      System.out.println("long");
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Map extends Item { }
