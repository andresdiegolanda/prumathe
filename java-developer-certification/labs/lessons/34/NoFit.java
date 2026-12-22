import java.util.function.BiFunction;
import java.util.function.BinaryOperator;
import java.util.function.Function;
import java.util.function.Supplier;

public class NoFit {
  public static void main(String[] args) {
    Function<String, int> a = s -> s.length();
    BinaryOperator<String, Integer> b = (s, n) -> s;
    Supplier<String> c = s -> s;
    Function<String, Integer> d = s -> s.isEmpty();
    BiFunction<Integer, Integer, Integer> wide = Integer::sum;
    BinaryOperator<Integer> narrow = wide;
  }
}
