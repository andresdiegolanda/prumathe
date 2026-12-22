public class Static {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.kind());
  }
}

class Item {
  static String kind() { return "item"; }
}

class Book extends Item {
  static String kind() { return "book"; }
}
