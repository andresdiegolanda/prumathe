import java.util.*;
import java.util.stream.*;

public class Parts {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14, 7);
    show(days.stream().collect(Collectors.partitioningBy(n -> n > 10)));
    show(days.stream().collect(Collectors.partitioningBy(n -> n > 100)));
    show(days.stream().collect(Collectors.partitioningBy(n -> n > 10, Collectors.summingInt(n -> n))));
    show(days.stream().collect(Collectors.groupingBy(n -> n > 100)));
    show(Stream.<Integer>empty().collect(Collectors.partitioningBy(n -> n > 10)));
  }

  static void show(Object result) { System.out.println(result); }
}
