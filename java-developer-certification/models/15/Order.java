public class Order {
  public static void main(String[] args) {
    Book book = new Book();
  }
}

class Book {
  int pages = 100;
  { pages = 200; }
  Book() {
    System.out.println(pages);
  }
}
