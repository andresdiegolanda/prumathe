public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    a.pages = 100;
    b.pages = 200;
    a.shelf = 1;
    b.shelf = 2;
    System.out.print(a.pages + " ");
    System.out.println(a.shelf);
  }
}

class Book {
  int pages;
  static int shelf;
}
