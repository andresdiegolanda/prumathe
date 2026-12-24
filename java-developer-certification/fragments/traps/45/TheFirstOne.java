import java.util.*;
public class TheFirstOne {
  public static void main(String[] args) {
    var first = List.of(21, 14, 7)
        .parallelStream()
        .filter(d -> d < 20)
        .findFirst();
    System.out.println(first.get());
  }
}
