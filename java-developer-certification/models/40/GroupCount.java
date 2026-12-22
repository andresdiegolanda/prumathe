import java.util.*;
import java.util.stream.*;

public class GroupCount {
  public static void main(String[] args) {
    List<String> names = List.of("Emma",
        "Faust", "Dune", "Odas");
    Map<Integer, Long> by =
        names.stream().collect(
            Collectors.groupingBy(
                t -> t.length(),
                Collectors.counting()));
    System.out.println(by);
  }
}
