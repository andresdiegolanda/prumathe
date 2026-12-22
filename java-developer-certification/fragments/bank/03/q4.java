public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    copyOf(a).pages = 500;
    Book c = copyOf(a);
    c.pages = c.pages + 1;
    System.out.print(a.pages + " ");
    System.out.println(c.pages);
  }

  static Book copyOf(Book b) {
    Book made = new Book();
    made.pages = b.pages;
    return made;
  }
}
class Book { int pages = 310; }
