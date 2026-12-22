import java.util.function.BiFunction;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;
import java.util.function.UnaryOperator;

public class Families {
  public static void main(String[] args) {
    Supplier<Book> make = () -> new Book("Dune", 310);
    Predicate<Book> big = b -> b.pages() > 300;
    Function<Book, String> title = b -> b.title();
    UnaryOperator<String> loud = s -> s.toUpperCase();
    BiFunction<String, Integer, Book> build = (t, p) -> new Book(t, p);
    BinaryOperator<Integer> add = (a, b) -> a + b;
    Consumer<String> show = s -> System.out.println(s);
    Book book = make.get();
    show.accept(big.test(book) + " " + loud.apply(title.apply(book)));
    show.accept(build.apply("Emma", add.apply(400, 74)).toString());
  }
}

record Book(String title, int pages) {}
