public class OrderCall {
  public static void main(String[] args) {
    Book book = new Book();
  }
}
class Item {
  Item() { show(); }
  void show() { }
}
class Book extends Item {
  int pages = 100;
  void show() {
    System.out.println(pages);
  }
}
