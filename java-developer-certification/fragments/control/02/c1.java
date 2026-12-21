class Book {
  String title;
  int pages;
}

public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    Book c = a;
    int n = 3;
    System.out.println((a == c) + " " + (a == b) + " " + n);
  }
}
