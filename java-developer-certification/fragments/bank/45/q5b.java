import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Collection<Integer> out =
        new ConcurrentSkipListSet<>();
    IntStream.range(0, 6).parallel()
        .forEach(n -> out.add(n / 2));
    System.out.println(out.size());
  }
}
