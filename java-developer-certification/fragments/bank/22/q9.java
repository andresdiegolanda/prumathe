public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.print(book.a + " ");
    System.out.println(book.b);
  }
}
class Item {
  Item() { fill(); }
  void fill() { }
}
class Book extends Item {
  int a = 1;
  int b;
  void fill() { a = 5; b = 5; }
}
