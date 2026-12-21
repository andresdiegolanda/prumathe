public class Roots {
  static Book best;

  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    a = b;
    best = b;
    a = null;
    b = null;
    best = null;
    System.out.println("done");
  }
}

class Book {
  int pages;
}
