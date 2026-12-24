import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Map<Integer, Long> m = Stream
        .of("a", "bb", "cc").collect(
            Collectors.groupingBy(
              s -> s.length(),
              Collectors.counting()));
    System.out.println("ok");
  }
}
