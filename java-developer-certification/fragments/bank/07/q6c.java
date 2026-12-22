public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    Book other = book;
    System.out.println("end");
  }
}

class Book {
  int pages;
}
