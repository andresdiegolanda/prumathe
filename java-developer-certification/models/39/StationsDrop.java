import java.util.*;

public class StationsDrop {
  public static void main(String[] args) {
    List<Integer> pages =
        List.of(96, 310, 88, 474);
    List<Integer> some = pages.stream()
        .dropWhile(n -> n < 100)
        .toList();
    System.out.println(some);
  }
}
