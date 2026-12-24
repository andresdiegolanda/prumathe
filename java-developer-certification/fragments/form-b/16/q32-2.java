public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    a.last.pages = 9;
    System.out.print(a.pages + " ");
    System.out.println(b.pages);
  }
}
class Book {
  static Book last;
  int pages = 1;
  Book() { last = this; }
}
