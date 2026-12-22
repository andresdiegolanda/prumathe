import java.util.*;
import java.util.stream.*;

public class TwiceNew {
  public static void main(String[] args) {
    var pages = List.of(310, 96);
    Stream<Integer> s = pages.stream();
    s.forEach(System.out::println);
    s = pages.stream();
    s.forEach(System.out::println);
  }
}
