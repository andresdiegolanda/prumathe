import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var names =
        List.of("Emma", "It", "Dune");
    var m = names.stream().collect(
        Collectors.groupingBy(
            s -> s.length(),
            TreeMap::new,
            Collectors.mapping(
              s -> s.substring(0, 1),
              Collectors.joining("-"))));
    System.out.println(m);
  }
}
