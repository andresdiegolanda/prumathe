public class Shape {
  public static void main(String[] args) {
    Rule rule = b -> b.pages > 300;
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
