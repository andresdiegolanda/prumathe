public class WildSuper {
  public static void main(String[] args) {
    Box<Item> items = new Box<>();
    Box<? super Book> box = items;
    box.value = new Book();
    Object any = box.value;
  }
}
class Box<T> { T value; }
class Item { }
class Book extends Item { }
class Map extends Item { }
