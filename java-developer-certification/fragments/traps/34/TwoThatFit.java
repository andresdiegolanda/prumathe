import java.util.function.*;
public class TwoThatFit {
  public static void main(String[] args) {
    Function<Book, String> f = Book::name;
  }
}
class Book {
  String name() { return "a"; }
  static String name(Book b) {
    return "b";
  }
}
