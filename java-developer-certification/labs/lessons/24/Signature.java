public class Signature {
  public static void main(String[] args) {
    System.out.println(new Book(310).equals(new Book(310)));
  }
}

class Book {
  int pages;

  Book(int p) {
    pages = p;
  }

  @Override
  public boolean equals(Book other) {
    return other.pages == pages;
  }

  @Override
  int hashCode() {
    return pages;
  }
}
