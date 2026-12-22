import java.util.*;
import java.util.stream.*;

public class Types {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune", "Faust");
    Map<Integer, Integer> a = names.stream().collect(Collectors.groupingBy(t -> t.length(), Collectors.counting()));
    Map<Integer, String> b = names.stream().collect(Collectors.groupingBy(t -> t.length()));
    int c = names.stream().collect(Collectors.averagingInt(t -> t.length()));
    int d = names.stream().map(t -> t.length()).reduce((x, y) -> x + y);
  }
}
