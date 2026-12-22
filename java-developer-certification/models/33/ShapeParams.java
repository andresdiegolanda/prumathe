public class ShapeParams {
  public static void main(String[] args) {
    Rule rule = () -> true;
    Book book = new Book();
    System.out.println(rule.ok(book));
  }
}
interface Rule {
  boolean ok(Book b);
}
class Book {
  int pages = 310;
}
