public class Lost {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    a = b;
    b = null;
    System.out.println(a.pages);
  }
}

class Book {
  int pages;
}
