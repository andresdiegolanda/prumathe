public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = a;
    Book c = new Book();
    a = c;
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(b != c);
    System.out.println(b == null);
  }
}

class Book {
  int pages;
}
