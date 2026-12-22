public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    book = null;
    System.out.println("end");
  }
}

class Book {
  int pages;
}
