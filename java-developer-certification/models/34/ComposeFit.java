import java.util.function.*;

public class ComposeFit {
  public static void main(String[] args) {
    Function<Integer, String> text =
        n -> n + " days";
    Function<Integer, Integer> add =
        n -> n + 7;
    Function<Integer, Integer> both =
        text.andThen(add);
    System.out.println(both.apply(14));
  }
}
