public class Layers {
  public static void main(String[] args) {
    Book book = new Book();
    book.title = "Dune";
    book.pages = 310;
    System.out.println(book.title);
  }
}

class Item {
  String title;
}

class Book extends Item {
  int pages;
}
