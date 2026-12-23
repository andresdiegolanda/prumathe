import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
  Function<int, String> a;
  IntFunction<String> b;
  Supplier<int[]> c;
  Predicate<boolean> d;
  UnaryOperator<Integer> e;
}
