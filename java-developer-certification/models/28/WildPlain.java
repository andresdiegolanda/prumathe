public class WildPlain {
  public static void main(String[] args) {
    Box<Book> books = new Box<>();
    books.value = new Book();
    Box<Item> box = books;
    Item item = box.value;
  }
}
class Box<T> { T value; }
class Item { }
class Book extends Item { }
class Map extends Item { }
