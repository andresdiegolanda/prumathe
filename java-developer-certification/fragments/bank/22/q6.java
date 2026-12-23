public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.print(book.days + " ");
    System.out.println(book.read());
  }
}
class Item {
  int days = 21;
  int read() { return days; }
}
class Book extends Item {
  int days = 7;
}
