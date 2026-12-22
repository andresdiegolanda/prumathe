import java.util.function.*;

public class Static {
  public static void main(String[] args) {
    Book dune = new Book(310);
    Function<Book, Integer> f =
        Book::half;
    System.out.println(f.apply(dune));
  }
}
record Book(int pages) {
  static int half(Book b) {
    return b.pages / 2;
  }
}
