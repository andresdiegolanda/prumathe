import java.util.function.*;

public class Unbound {
  public static void main(String[] args) {
    Book dune = new Book(310);
    Function<Book, Integer> f =
        Book::pages;
    System.out.println(f.apply(dune));
  }
}
record Book(int pages) {
  static int half(Book b) {
    return b.pages / 2;
  }
}
