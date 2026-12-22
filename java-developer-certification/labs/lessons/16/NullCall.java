public class NullCall {
  public static void main(String[] args) {
    Shelf shelf = null;
    System.out.println(shelf.size());
    System.out.println(shelf.books());
  }
}

class Shelf {
  int books = 3;

  static int size() {
    return 40;
  }

  int books() {
    return books;
  }
}
