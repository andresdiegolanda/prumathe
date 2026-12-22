public class Label {
  public static void main(String[] args) {
    Item item = new Book();
    Book book = (Book) item;
    System.out.println(book.pages);
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Map extends Item { }
