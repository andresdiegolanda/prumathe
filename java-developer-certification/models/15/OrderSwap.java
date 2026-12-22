public class OrderSwap {
  public static void main(String[] args) {
    Book book = new Book();
  }
}

class Book {
  { pages = 200; }
  int pages = 100;
  Book() {
    System.out.println(pages);
  }
}
