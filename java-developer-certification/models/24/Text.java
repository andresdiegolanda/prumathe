public class Text {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book);
    System.out.println("Lent: " + book);
  }
}
class Book {
  int pages = 310;
  public int hashCode() { return pages; }
  public String toString() {
    return "Book of " + pages;
  }
}
