import java.util.function.*;
public class InsideOut {
  public static void main(String[] args) {
    IntUnaryOperator add = n -> n + 1;
    IntUnaryOperator ten = n -> n * 10;
    System.out.println(
        add.andThen(ten).applyAsInt(2));
    System.out.println(
        add.compose(ten).applyAsInt(2));
  }
}
