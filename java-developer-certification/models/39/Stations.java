import java.util.*;

public class Stations {
  public static void main(String[] args) {
    List<Integer> pages =
        List.of(96, 310, 88, 474);
    List<Integer> some = pages.stream()
        .filter(n -> n < 100)
        .toList();
    System.out.println(some);
  }
}
