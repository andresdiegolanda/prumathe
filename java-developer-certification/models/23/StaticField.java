public class StaticField {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.kind);
  }
}

class Item {
  String kind = "item";
}

class Book extends Item {
  String kind = "book";
}
