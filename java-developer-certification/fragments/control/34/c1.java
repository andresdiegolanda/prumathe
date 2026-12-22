import java.util.function.*;

public class Main {
  public static void main(String[] args) {
    Function<Integer, Integer> add =
        n -> n + 1;
    Function<Integer, Integer> ten =
        n -> n * 10;
    var f = add.compose(ten);
    System.out.println(f.apply(2));
  }
}
