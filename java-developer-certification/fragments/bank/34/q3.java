import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    IntUnaryOperator add = n -> n + 1;
    IntUnaryOperator twice = n -> n * 2;
    IntUnaryOperator less = n -> n - 3;
    var f =
        twice.compose(add).andThen(less);
    System.out.println(f.applyAsInt(5));
  }
}
