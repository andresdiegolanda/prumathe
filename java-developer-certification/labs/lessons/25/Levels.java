public class Levels {
  public static void main(String[] args) {
    Item item = new Comic();
    System.out.println(item.label() + " " + item.days());
  }
}

abstract class Item {
  Item() {
    System.out.println("building an item");
  }

  abstract String label();

  abstract int days();
}

abstract class Book extends Item {
  int days() {
    return 21;
  }
}

class Comic extends Book {
  String label() {
    return "comic";
  }
}
