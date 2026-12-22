import java.util.*;

public class StationsTake {
  public static void main(String[] args) {
    List<Integer> pages =
        List.of(96, 310, 88, 474);
    List<Integer> some = pages.stream()
        .takeWhile(n -> n < 100)
        .toList();
    System.out.println(some);
  }
}
