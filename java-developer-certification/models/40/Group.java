import java.util.*;
import java.util.stream.*;

public class Group {
  public static void main(String[] args) {
    List<String> names = List.of("Emma",
        "Faust", "Dune", "Odas");
    Map<Integer, List<String>> by =
        names.stream().collect(
            Collectors.groupingBy(
                t -> t.length()));
    System.out.println(by);
  }
}
