import java.util.*;
import java.util.stream.*;

public class ShortLimit {
  public static void main(String[] args) {
    List<Integer> some =
        Stream.iterate(1, n -> n * 3)
            .filter(n -> n > 5)
            .limit(2)
            .toList();
    System.out.println(some);
  }
}
