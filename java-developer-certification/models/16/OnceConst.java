public class OnceConst {
  public static void main(String[] args) {
    Book a = null;
    int n = Book.MAX;
    n = Book.MAX;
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
