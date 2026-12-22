import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.IntFunction;
import java.util.function.Supplier;

public class Four {
  public static void main(String[] args) {
    String title = "Dune";
    Function<String, Integer> fixed = Integer::parseInt;
    Supplier<Integer> bound = title::length;
    Function<String, Integer> unbound = String::length;
    BiFunction<String, String, Integer> search = String::indexOf;
    Function<String, StringBuilder> make = StringBuilder::new;
    IntFunction<int[]> row = int[]::new;
    title = "Ulysses";
    System.out.println(fixed.apply("21") + " " + bound.get() + " " + unbound.apply(title));
    System.out.println(search.apply("Ulysses", "s") + " " + make.apply("Emma").reverse() + " " + row.apply(3).length);
  }
}
