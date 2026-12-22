public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = a;
    a = new Book();
    a.pages = 90;
    b.pages = b.pages + 1;
    System.out.print(a.pages + " ");
    System.out.println(b.pages);
  }
}

class Book {
  int pages;
}
