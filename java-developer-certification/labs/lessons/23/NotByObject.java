public class NotByObject {
  public static void main(String[] args) {
    Book book = new Book();
    Item item = book;
    System.out.println(book.kind + " " + book.type() + " " + book.name());
    System.out.println(item.kind + " " + item.type() + " " + item.name());
    System.out.println(item.show());
  }
}

class Item {
  String kind = "item";

  static String type() {
    return "Item";
  }

  String name() {
    return "an item";
  }

  private String secret() {
    return "of the item";
  }

  String show() {
    return secret();
  }
}

class Book extends Item {
  String kind = "book";

  static String type() {
    return "Book";
  }

  String name() {
    return "a book";
  }

  String secret() {
    return "of the book";
  }
}
