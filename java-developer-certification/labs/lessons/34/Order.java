import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;

public class Order {
  public static void main(String[] args) {
    Function<Integer, Integer> add = n -> n + 1;
    Function<Integer, Integer> square = n -> n * n;
    System.out.println(add.andThen(square).apply(3) + " " + add.compose(square).apply(3));
    Predicate<String> empty = s -> s.isEmpty();
    Predicate<String> small = s -> s.length() < 5;
    System.out.println(small.and(empty.negate()).test("Dune") + " " + empty.or(small).test("Ulysses"));
    Consumer<String> first = s -> System.out.print(s + ", ");
    first.andThen(s -> System.out.println(s.length())).accept("Emma");
  }
}
