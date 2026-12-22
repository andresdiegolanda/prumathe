import java.util.*;
import java.util.stream.*;

public class Sources {
  public static void main(String[] args) {
    System.out.println(Stream.of("Emma", "Dune").count());
    System.out.println(Arrays.stream(new int[] {21, 14}).sum());
    System.out.println(IntStream.range(1, 4).sum() + " " + IntStream.rangeClosed(1, 4).sum());
    System.out.println(Stream.concat(Stream.of(1), Stream.of(2, 3)).toList());
    System.out.println(Map.of("Emma", 21).entrySet().stream().map(e -> e.getKey() + e.getValue()).toList());
    System.out.println("dune".chars().filter(c -> c > 'e').count());
    System.out.println(Stream.empty().findFirst().isPresent());
  }
}
