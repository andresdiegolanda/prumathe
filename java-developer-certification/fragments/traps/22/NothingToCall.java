public class NothingToCall {
  public static void main(String[] args) {
    Book book = new Book();
  }
}
class Item {
  Item(int days) { }
}
class Book extends Item { }
