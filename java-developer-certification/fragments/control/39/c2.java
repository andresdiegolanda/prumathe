import java.util.*;

public class Main {
  public static void main(String[] args) {
    List<Integer> days = List.of(21, 14);
    int total = days.stream()
        .filter(n -> n > 10)
        .sum();
    System.out.println(total);
  }
}
