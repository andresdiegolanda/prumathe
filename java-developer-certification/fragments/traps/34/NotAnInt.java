import java.util.function.*;
public class NotAnInt {
  public static void main(String[] args) {
    Function<int, String> f =
        n -> "*".repeat(n);
    System.out.println(f.apply(3));
  }
}
