import java.util.*;

public class BoxAverage {
  public static void main(String[] args) {
    var pages = List.of(310, 96, 474);
    OptionalDouble big = pages.stream()
        .mapToInt(n -> n)
        .average();
    System.out.println(big.getAsDouble());
  }
}
