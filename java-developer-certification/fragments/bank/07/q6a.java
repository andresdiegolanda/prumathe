public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    System.gc();
    System.out.println("end");
  }
}

class Book {
  int pages;
}
