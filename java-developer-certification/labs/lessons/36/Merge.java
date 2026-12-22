import java.util.*;

public class Merge {
  public static void main(String[] args) {
    Map<String, Integer> times = new TreeMap<>();
    for (String t : List.of("Emma", "Dune", "Emma")) times.merge(t, 1, Integer::sum);
    System.out.println(times);
    times.merge("Dune", 1, (old, one) -> null);
    System.out.println(times);
    times.compute("Emma", (k, v) -> v == null ? 1 : v * 10);
    times.computeIfPresent("Odas", (k, v) -> v + 1);
    times.computeIfAbsent("Faust", k -> k.length());
    System.out.println(times);
    Map<Integer, List<String>> byLength = new TreeMap<>();
    for (String t : List.of("Emma", "Dune", "Faust")) byLength.computeIfAbsent(t.length(), k -> new ArrayList<>()).add(t);
    System.out.println(byLength);
  }
}
