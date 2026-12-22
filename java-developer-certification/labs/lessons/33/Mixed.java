import java.util.function.BinaryOperator;
import java.util.function.Supplier;

public class Mixed {
  public static void main(String[] args) {
    BinaryOperator<Integer> a = (Integer x, y) -> x + y;
    BinaryOperator<Integer> b = (var x, Integer y) -> x + y;
    BinaryOperator<Integer> c = x, y -> x + y;
    Supplier<Integer> d = () -> { 21; };
  }
}
