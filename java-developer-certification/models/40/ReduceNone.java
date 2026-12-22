import java.util.*;

public class ReduceNone {
  public static void main(String[] args) {
    var days = List.of(21, 14, 7);
    var total = days.stream()
        .reduce((a, b) -> a + b);
    System.out.println(total);
  }
}
