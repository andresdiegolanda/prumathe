import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
  static void go(Supplier<String> a,
      ToIntFunction<String> b,
      IntFunction<String> c,
      Predicate<String> d) {
    a.get();
    b.apply("Dune");
    c.apply(7);
    d.accept("Dune");
  }
}
