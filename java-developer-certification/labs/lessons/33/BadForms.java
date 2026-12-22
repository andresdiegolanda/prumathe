import java.util.function.BinaryOperator;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class BadForms {
  public static void main(String[] args) {
    String text = "Dune";
    var free = () -> 21;
    Object any = () -> 21;
    Predicate<String> repeated = text -> text.isEmpty();
    BinaryOperator<Integer> one = a -> a;
    Supplier<Integer> wrong = () -> "21";
  }
}
