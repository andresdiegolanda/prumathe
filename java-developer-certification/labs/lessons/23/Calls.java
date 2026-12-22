public class Calls {
  public static void main(String[] args) {
    Item[] items = {new Item(), new Book(), new Comic()};
    for (Item item : items) System.out.println(item.label() + " " + item.days());
  }
}

class Item {
  String label() {
    return "item";
  }

  int days() {
    return 21;
  }
}

class Book extends Item {
  String label() {
    return "book, " + super.label();
  }
}

class Comic extends Book {
  int days() {
    return 7;
  }
}
