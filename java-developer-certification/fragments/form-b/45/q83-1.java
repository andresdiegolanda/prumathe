import java.util.*;
import java.util.concurrent.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Map<Integer, Integer> map =
        new ConcurrentHashMap<>();
    IntStream.of(5, 6, 5).parallel()
        .forEach(n -> map.merge(
            n, 1, Integer::sum));
    System.out.print(map.get(5) + " ");
    map.put(6, null);
    System.out.println(map.get(6));
  }
}
