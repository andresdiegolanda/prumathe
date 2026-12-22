public class Once {
  public static void main(String[] args) {
    Book a = null;
    a = new Book();
    a = new Book();
  }
}

class Book {
  static final int MAX = 50;
  static int made = 5;
  static { made = made * 2; }
  int id;
  { id = made; }
  Book() { made++; }
}
