public class Main {
  public static void main(String[] args) {
    System.out.println(new Book().pages);
  }
}
class Book {
  static int SIZE = 9;
  int pages = 1;
  Book() { this(size()); }
  Book(int n) { pages = n; }
  int size() { return 3; }
}
