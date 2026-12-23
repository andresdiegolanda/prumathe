public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    book.open();
    Item item = book;
    item.open();
    ((Book) item).open();
  }
}
class Item {
  void open() throws Exception { }
}
class Book extends Item {
  void open() { }
}
