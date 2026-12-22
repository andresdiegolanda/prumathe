import java.util.*;

public class Reduce {
  public static void main(String[] args) {
    var days = List.of(21, 14, 7);
    int total = days.stream()
        .reduce(0, (a, b) -> a + b);
    System.out.println(total);
  }
}
