import java.util.function.*;

public class ComposeBefore {
  public static void main(String[] args) {
    Function<Integer, Integer> twice =
        n -> n * 2;
    Function<Integer, Integer> add =
        n -> n + 7;
    Function<Integer, Integer> both =
        twice.compose(add);
    System.out.println(both.apply(14));
  }
}
