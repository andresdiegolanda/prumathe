import java.util.function.*;
public class Kept {
  public static void main(String[] args) {
    int days = 7;
    IntUnaryOperator add = n -> n + days;
    int a = add.applyAsInt(14);
    IntUnaryOperator twice = n -> n * 2;
    var both = add.andThen(twice);
    int b = both.applyAsInt(14);
    System.out.println(a + " " + b);
  }
}
