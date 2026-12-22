public class Born {
  public static void main(String[] args) {
    Book book = new Book(310);
    System.out.println(book.pages);
  }
}

class Book {
  int pages = 100;
  String state;
  { state = "new"; }
  Book(int n) {
    pages = n;
  }
}
