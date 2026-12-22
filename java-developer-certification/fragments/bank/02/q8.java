public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = a;
    Book c = new Book();
    b = c;
    c = a;
    System.out.println(b == c);
  }
}

class Book {
  int pages;
}
