public class OneMoreThrow {
  public static void main(String[] args) {
    Item item = new Book();
  }
}
class Item {
  void open() { }
}
class Book extends Item {
  void open() throws Exception { }
}
