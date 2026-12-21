public class Main {
  public static void main(String[] args) {
    int n = 5;
    Book b = new Book();
    change(n, b);
    System.out.println(n + " " + b.pages);
  }

  static void change(int n, Book b) {
    n = 9;
    b.pages = 9;
  }
}

class Book {
  int pages;
}
