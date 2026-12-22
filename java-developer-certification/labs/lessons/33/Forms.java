import java.util.function.BinaryOperator;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class Forms {
  public static void main(String[] args) {
    Supplier<String> none = () -> "Dune";
    Predicate<String> bare = s -> s.isEmpty();
    Predicate<String> round = (s) -> s.isEmpty();
    Predicate<String> typed = (String s) -> s.isEmpty();
    Predicate<String> inferred = (var s) -> s.isEmpty();
    Predicate<String> block = s -> {
      int size = s.length();
      return size == 0;
    };
    BinaryOperator<Integer> two = (a, b) -> a + b;
    Runnable nothing = () -> {};
    nothing.run();
    System.out.println(none.get() + " " + bare.test("") + " " + round.test("x") + " " + typed.test(""));
    System.out.println(inferred.test("x") + " " + block.test("") + " " + two.apply(14, 7));
  }
}
