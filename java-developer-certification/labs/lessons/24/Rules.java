public class Rules {
  public static void main(String[] args) {
    Book a = new Book(310), b = new Book(310), c = new Book(500);
    System.out.println(a.equals(a) + " " + a.equals(b) + " " + b.equals(a));
    System.out.println(a.equals(c) + " " + a.equals(null) + " " + a.equals("310"));
    System.out.println(a.hashCode() == b.hashCode());
    System.out.println(c.hashCode() == new Book(505).hashCode());
  }
}

class Book {
  int pages;

  Book(int p) {
    pages = p;
  }

  @Override
  public boolean equals(Object o) {
    return o instanceof Book b && b.pages == pages;
  }

  @Override
  public int hashCode() {
    return pages / 100;
  }
}
