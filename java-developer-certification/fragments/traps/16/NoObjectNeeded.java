public class NoObjectNeeded {
  public static void main(String[] args) {
    Book book = null;
    System.out.println(book.max());
  }
}
class Item {
  static int max() { return 3; }
}
class Book extends Item { }
