import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    Runnable a = () -> 7;
    Runnable b = () -> "Dune".length();
    Supplier<Integer> c = () -> { };
    Supplier<Integer> d =
        () -> { return 7; };
  }
}
