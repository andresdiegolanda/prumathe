public class NotYet {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.open);
  }
}
class Item {
  Item() { show(); }
  void show() { }
}
class Book extends Item {
  boolean open = true;
  void show() {
    System.out.println(open);
  }
}
