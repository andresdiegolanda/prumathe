import java.util.*;

public class Box {
  public static void main(String[] args) {
    var pages = List.of(310, 96, 474);
    Optional<Integer> big = pages.stream()
        .filter(n -> n > 400)
        .findFirst();
    System.out.println(big.orElse(0));
  }
}
