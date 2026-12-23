import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Function<String, Integer> size =
        s -> s.length();
    Function<Integer, String> stars =
        n -> "*".repeat(n);
    var f = stars.compose(size);
    System.out.println(f.apply("Dune"));
  }
}
