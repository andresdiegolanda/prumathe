public class ByTheLabel {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.max());
  }
}
class Item {
  static int max() { return 3; }
}
class Book extends Item {
  static int max() { return 5; }
}
