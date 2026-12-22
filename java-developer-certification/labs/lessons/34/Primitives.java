import java.util.function.DoubleUnaryOperator;
import java.util.function.IntBinaryOperator;
import java.util.function.IntFunction;
import java.util.function.IntPredicate;
import java.util.function.IntToDoubleFunction;
import java.util.function.ToIntFunction;

public class Primitives {
  public static void main(String[] args) {
    ToIntFunction<String> size = s -> s.length();
    IntFunction<String> stars = n -> "*".repeat(n);
    IntPredicate late = n -> n > 21;
    IntBinaryOperator add = (a, b) -> a + b;
    IntToDoubleFunction half = n -> n / 2.0;
    DoubleUnaryOperator twice = d -> d * 2;
    System.out.println(size.applyAsInt("Dune") + " " + stars.apply(3) + " " + late.test(30));
    System.out.println(add.applyAsInt(14, 7) + " " + half.applyAsDouble(21) + " " + twice.applyAsDouble(1.5));
  }
}
