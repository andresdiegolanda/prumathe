public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Book {
  int pages;
  Book(String t) { pages = 1; this(5); }
  Book() { this(5); pages++; }
  Book(int n) { pages = n; }
  void reset() { this(5); }
}
