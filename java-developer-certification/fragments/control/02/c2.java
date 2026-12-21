public class Main {
  public static void main(String[] args) {
    Book x = new Book();
    Book y = x;
    Book z = new Book();
    y.pages = 7;
    z.pages = 7;
    System.out.println(x.pages + " " + (x == z));
  }
}

class Book {
  int pages;
}
