import java.util.*;
public class StopsThere {
  public static void main(String[] args) {
    var pages = List.of(96, 310, 88);
    System.out.println(pages.stream()
        .filter(n -> n < 100).toList());
    System.out.println(pages.stream()
        .takeWhile(n -> n < 100)
        .toList());
  }
}
