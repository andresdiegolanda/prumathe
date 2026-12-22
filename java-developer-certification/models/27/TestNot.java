public class TestNot {
  public static void main(String[] args) {
    Item item = new Book();
    if (!(item instanceof Book b))
      return;
    System.out.println(b.pages);
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Map extends Item { }
