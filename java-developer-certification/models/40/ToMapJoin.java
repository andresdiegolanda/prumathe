import java.util.*;
import java.util.stream.*;

public class ToMapJoin {
  public static void main(String[] args) {
    List<String> names =
        List.of("Emma", "Faust", "Dune");
    Map<Integer, String> by =
        names.stream().collect(
            Collectors.toMap(
                t -> t.length(),
                t -> t,
                (a, b) -> a + "+" + b));
    System.out.println(by);
  }
}
