import java.util.function.*;
public class JustOneType {
  public static void main(String[] args) {
    BinaryOperator<Long, Long, Long> sum =
        (a, b) -> a + b;
  }
}
