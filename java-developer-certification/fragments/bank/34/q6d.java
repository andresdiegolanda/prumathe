import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    BiFunction<Long, Long, Long> f =
        (a, b) -> a + b;
    System.out.println(f.apply(3L, 4L));
  }
}
