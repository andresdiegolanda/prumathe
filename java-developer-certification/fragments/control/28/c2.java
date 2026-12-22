public class Main {
  public static void main(String[] args) {
    Box<Item> items = new Box<>();
    Box<? super Book> box = items;
    box.value = new Book();
    Item item = box.value;
    System.out.println(item.days);
  }
}

class Box<T> { T value; }
class Item { int days = 21; }
class Book extends Item { }
