import java.util.*;
import java.util.stream.*;

public class Results {
  public static void main(String[] args) {
    List<Integer> fixed = Stream.of(3, 1, 3).distinct().sorted().toList();
    System.out.println(fixed);
    List<Integer> mine = Stream.of(3, 1).collect(Collectors.toCollection(ArrayList::new));
    mine.add(2);
    System.out.println(mine);
    Integer[] array = Stream.of(3, 1).toArray(Integer[]::new);
    System.out.println(array.length);
    fixed.add(2);
  }
}
