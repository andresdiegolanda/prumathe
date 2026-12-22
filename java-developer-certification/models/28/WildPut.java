public class WildPut {
  public static void main(String[] args) {
    Box<Book> books = new Box<>();
    books.value = new Book();
    Box<? extends Item> box = books;
    box.value = new Book();
  }
}
class Box<T> { T value; }
class Item { }
class Book extends Item { }
class Map extends Item { }
