import java.util.*;
public class Flow {
  public static void main(String[] args) {
    var pages = List.of(310, 96, 474);
    var big = pages.stream()
        .filter(n -> n > 100)
        .map(n -> n / 10);
    var list = big.toList();
    System.out.println(list);
  }
}
