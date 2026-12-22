import java.util.*;
import java.util.stream.*;

public class Matches {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14, 7);
    System.out.println(days.stream().anyMatch(n -> n > 20) + " " + days.stream().allMatch(n -> n > 20) + " " + days.stream().noneMatch(n -> n > 30));
    System.out.println(Stream.<Integer>empty().anyMatch(n -> true) + " " + Stream.<Integer>empty().allMatch(n -> false));
    System.out.println(days.stream().min(Comparator.naturalOrder()).get() + " " + days.stream().max(Comparator.comparing(n -> n % 10)).get());
    System.out.println(days.stream().skip(1).findFirst().get() + " " + days.stream().skip(5).findFirst().isPresent());
  }
}
