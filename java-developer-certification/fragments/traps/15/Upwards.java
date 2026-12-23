public class Upwards {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.pages);
  }
}
class Book {
  Book() { pages = 3; }
  int pages = 1;
  { pages = 2; }
}
