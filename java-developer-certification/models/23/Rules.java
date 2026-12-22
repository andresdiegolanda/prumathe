public class Rules {
  public static void main(String[] args) {
    Shelf shelf = new Locked();
    Item item = shelf.take();
  }
}
class Item { }
class Book extends Item { }
class Shelf {
  Item take() { return new Item(); }
}
class Locked extends Shelf {
  @Override public Book take() {
    return new Book();
  }
}
