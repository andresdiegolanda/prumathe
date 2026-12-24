import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Map<Integer, Long> m = Stream
        .of("a", "bb", "cc").collect(
            Collectors.toMap(
              s -> s.length(),
              s -> 1L, Long::sum));
    System.out.println("ok");
  }
}
