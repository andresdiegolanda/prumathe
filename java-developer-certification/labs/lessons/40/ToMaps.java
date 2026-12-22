import java.util.*;
import java.util.stream.*;

public class ToMaps {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune", "Faust");
    show(names.stream().collect(Collectors.toMap(t -> t.charAt(0), String::length, Integer::sum, TreeMap::new)));
    show(names.stream().collect(Collectors.toMap(String::length, t -> t, (a, b) -> b, TreeMap::new)));
    show(names.stream().collect(Collectors.toMap(String::length, t -> t)));
  }

  static void show(Object result) { System.out.println(result); }
}
