public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.days);
  }
}
class Item {
  int days;
  Item(int d) { days = d; }
}
class Book extends Item {
  Book() { super(); days = 7; }
}
