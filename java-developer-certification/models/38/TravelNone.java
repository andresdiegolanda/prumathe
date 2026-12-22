import java.util.*;
import java.util.stream.*;

public class TravelNone {
  public static void main(String[] args) {
    var pages = List.of(310, 96, 474);
    System.out.println("ready");
    Stream<Integer> s = pages.stream()
        .filter(n -> n > 100)
        .map(n -> n / 10);
    System.out.println("end");
  }
}
