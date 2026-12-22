import java.util.*;
import java.util.stream.*;

public class Reduces {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14, 7);
    show(days.stream().reduce(0, Integer::sum) + " " + days.stream().reduce(Integer::max));
    show(Stream.<Integer>empty().reduce(0, Integer::sum) + " " + Stream.<Integer>empty().reduce(Integer::sum));
    show(days.stream().reduce(1, (a, b) -> a * b));
    show(days.stream().reduce(100, Integer::sum));
    show(Stream.of("Emma", "Dune").reduce("", String::concat));
  }

  static void show(Object result) { System.out.println(result); }
}
