import java.util.*;
import java.util.stream.*;

public class Short {
  public static void main(String[] args) {
    Optional<Integer> first =
        Stream.iterate(1, n -> n * 3)
            .filter(n -> n > 5)
            .findFirst();
    System.out.println(first.get());
  }
}
