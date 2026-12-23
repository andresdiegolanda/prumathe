public class NameAndNumber {
  public static void main(String[] args) {
    Book book = new Book();
    String text = book.toString();
    System.out.println(text);
  }
}
class Book {
  public int hashCode() { return 11; }
}
