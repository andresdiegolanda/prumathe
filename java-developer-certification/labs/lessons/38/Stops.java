import java.util.*;
import java.util.stream.*;

public class Stops {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14, 7);
    System.out.println(days.stream().peek(n -> System.out.print(n + " ")).anyMatch(n -> n < 20));
    System.out.println(days.stream().peek(n -> System.out.print(n + " ")).sorted().findFirst().get());
    System.out.println(days.stream().peek(n -> System.out.print(n + " ")).limit(1).toList());
    System.out.println(Stream.<Integer>empty().allMatch(n -> n > 100));
  }
}
