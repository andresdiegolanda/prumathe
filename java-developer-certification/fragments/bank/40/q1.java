import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var m = Stream.of("a", "b", "a")
        .collect(Collectors.toMap(
            s -> s, s -> 1,
            (x, y) -> x + y,
            TreeMap::new));
    System.out.println(m);
  }
}
