public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    b.pages = 96;
    swap(a, b);
    System.out.print(a.pages + " ");
    System.out.println(b.pages);
  }
  static void swap(Book a, Book b) {
    Book first = a;
    a = b;
    b = first;
  }
}
class Book { int pages; }
