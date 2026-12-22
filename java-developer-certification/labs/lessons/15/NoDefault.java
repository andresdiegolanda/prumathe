public class NoDefault {
  public static void main(String[] args) {
    Shelf a = new Shelf(3);
    Shelf b = new Shelf();
  }
}

class Shelf {
  int books;

  Shelf(int n) {
    books = n;
  }
}
