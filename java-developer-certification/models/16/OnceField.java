public class OnceField {
  public static void main(String[] args) {
    Book a = null;
    int n = Book.made;
    n = Book.made;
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
