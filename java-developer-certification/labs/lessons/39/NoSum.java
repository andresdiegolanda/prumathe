import java.util.*;
import java.util.stream.*;

public class NoSum {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14);
    int a = days.stream().sum();
    int b = days.stream().mapToInt(n -> n).average();
    int c = days.stream().mapToInt(n -> n).max();
    List<Integer> d = IntStream.of(1, 2).toList();
  }
}
