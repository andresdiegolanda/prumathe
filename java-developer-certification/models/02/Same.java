public class Same {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = a;
    Book c = new Book();
    System.out.println(a == b);
    System.out.println(a == c);
  }
}

class Book {
  int pages;
}
