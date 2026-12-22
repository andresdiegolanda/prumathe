import java.util.function.*;
public class Families {
  public static void main(String[] args) {
    Supplier<Book> make =
        () -> new Book();
    Predicate<Book> big =
        b -> b.pages > 300;
    Function<Book, Integer> days =
        b -> b.pages / 10;
    Consumer<Integer> show =
        n -> System.out.println(n);
    Book book = make.get();
    if (big.test(book))
      show.accept(days.apply(book));
  }
}
class Book { int pages = 310; }
