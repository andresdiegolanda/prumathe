public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    Book c = b;
    a = new Book();
    b = a;
    c = null;
    System.out.println(a.pages + b.pages);
  }
}

class Book {
  int pages;
}
