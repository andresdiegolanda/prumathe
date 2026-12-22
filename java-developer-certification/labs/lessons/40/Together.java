import java.util.*;
import java.util.stream.*;

public class Together {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune", "Faust");
    show(names.stream().collect(Collectors.joining(", ", "[", "]")));
    show(names.stream().collect(Collectors.averagingInt(String::length)));
    show(names.stream().collect(Collectors.collectingAndThen(Collectors.toList(), List::size)));
    show(names.stream().collect(Collectors.teeing(Collectors.counting(), Collectors.joining(), (n, all) -> n + " " + all)));
    show(names.stream().collect(Collectors.maxBy(Comparator.comparing(String::length))));
    show(names.stream().collect(Collectors.toUnmodifiableSet()).size());
  }

  static void show(Object result) { System.out.println(result); }
}
