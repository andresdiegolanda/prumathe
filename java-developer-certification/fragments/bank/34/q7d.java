import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Function<Book, Object> f =
        Book::isSame;
    System.out.println("ok");
  }
}
class Book {
  String name() { return "a"; }
  static String name(Book b) {
    return "b";
  }
  String title() { return "Dune"; }
  boolean isSame(int n) { return true; }
  static int pages(Book b) { return 310; }
}
