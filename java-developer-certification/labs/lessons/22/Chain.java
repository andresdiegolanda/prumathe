public class Chain {
  public static void main(String[] args) {
    new Comic("Dune", 48);
  }
}

class Item {
  Item(String title) {
    System.out.println("Item " + title);
  }
}

class Book extends Item {
  Book(String title, int pages) {
    super(title + "!");
    System.out.println("Book " + pages);
  }
}

class Comic extends Book {
  Comic(String title, int pages) {
    super(title, pages * 2);
    System.out.println("Comic " + pages);
  }
}
