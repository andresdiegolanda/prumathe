public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    Object c = b;
    System.out.print(a.equals(b) + " ");
    System.out.println(a.equals(c));
  }
}

class Book {
  int pages = 310;
  public boolean equals(Book o) {
    return o.pages == pages;
  }
}
