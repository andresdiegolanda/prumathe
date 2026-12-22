public class TooLate {
  public static void main(String[] args) {
    System.out.println(new Book(-5).pages);
  }
}

class Item {
  int pages;

  Item(int p) {
    pages = p;
  }
}

class Book extends Item {
  Book(int p) {
    if (p < 1) p = 1;
    super(p);
  }
}
