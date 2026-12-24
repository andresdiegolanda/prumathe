import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var a = Stream.of(1, 2, 3)
        .filter(n -> n > 2)
        .collect(Collectors.groupingBy(
            n -> n % 2));
    var b = Stream.of(1, 2, 3)
        .collect(Collectors.groupingBy(
            n -> n % 2, TreeMap::new,
            Collectors.filtering(
                n -> n > 2,
                Collectors.toList())));
    System.out.println(a + " " + b);
  }
}
