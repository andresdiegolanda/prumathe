public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    book = null;
    System.gc();
    System.out.println("here");
  }
}

class Book {
  int pages;
}
