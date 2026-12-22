public class Early {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println("main sees " + book.label());
  }
}

class Item {
  Item() {
    System.out.println("Item sees " + label());
  }

  String label() {
    return "item";
  }
}

class Book extends Item {
  String title = "Dune";

  String label() {
    return title;
  }
}
