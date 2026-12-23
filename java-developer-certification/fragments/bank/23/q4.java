public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.print(book.say() + " ");
    System.out.println(book.kind());
  }
}
class Item {
  static String kind() { return "Item"; }
  String say() { return kind(); }
}
class Book extends Item {
  static String kind() { return "Book"; }
}
