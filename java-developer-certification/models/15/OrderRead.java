public class OrderRead {
  public static void main(String[] args) {
    Book book = new Book();
  }
}

class Book {
  { System.out.println(pages); }
  int pages = 100;
  Book() {
    System.out.println(pages);
  }
}
