import java.util.function.*;

public class Maker {
  public static void main(String[] args) {
    Function<Integer, Book> f =
        Book::new;
    Book dune = f.apply(310);
    System.out.println(dune.pages());
  }
}
record Book(int pages) {
  static int half(Book b) {
    return b.pages / 2;
  }
}
