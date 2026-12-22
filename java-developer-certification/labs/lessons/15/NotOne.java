public class NotOne {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    System.out.println(shelf.books);
    shelf.Shelf();
    System.out.println(shelf.books);
  }
}

class Shelf {
  int books;

  void Shelf() {
    books = 3;
  }
}
