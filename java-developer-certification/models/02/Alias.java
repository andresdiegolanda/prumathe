public class Alias {
  public static void main(String[] args) {
    Book a = new Book();
    a.pages = 310;
    Book b = a;
    b.pages = 500;
    System.out.println(a.pages);
  }
}

class Book {
  int pages;
}
