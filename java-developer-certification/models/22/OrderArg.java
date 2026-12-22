public class OrderArg {
  public static void main(String[] args) {
    Book book = new Book(310);
  }
}
class Item {
  int days = 21;
  Item(int d) {
    System.out.println(days);
  }
}
class Book extends Item {
  int pages = 100;
  Book(int n) { pages = n; }
}
