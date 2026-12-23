public class OwnCode {
  public static void main(String[] args) {
    Item item = new Book();
    item.show();
  }
}
class Item {
  private int code() { return 1; }
  void show() {
    System.out.println(code());
  }
}
class Book extends Item {
  int code() { return 2; }
}
