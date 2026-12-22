import java.util.function.*;

public class Bound {
  public static void main(String[] args) {
    Book dune = new Book(310);
    Supplier<Integer> f =
        dune::pages;
    System.out.println(f.get());
  }
}
record Book(int pages) {
  static int half(Book b) {
    return b.pages / 2;
  }
}
