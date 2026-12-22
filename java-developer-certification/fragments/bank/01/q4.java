public class Main {
  public static void main(String[] args) {
    Shelf shelf = new Shelf();
    System.out.println(shelf.books == 0);
    System.out.println(shelf.tag == "");
    System.out.println(shelf.open);
    System.out.println(shelf.tag == null);
  }
}

class Shelf {
  int books;
  boolean open;
  String tag;
}
