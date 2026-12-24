public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    Book c = a;
    a = null;
    b = c;
    System.out.println(b.pages);
  }
}

class Book {
  int pages;
}
