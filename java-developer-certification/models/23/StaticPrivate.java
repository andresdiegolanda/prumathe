public class StaticPrivate {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.show());
  }
}

class Item {
  String show() { return kind(); }
  private String kind() { return "item"; }
}

class Book extends Item {
  String kind() { return "book"; }
}
