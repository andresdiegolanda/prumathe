import java.util.*;

public class Factories {
  public static void main(String[] args) {
    Map<String, Integer> days = Map.of("Emma", 21);
    attempt("Map.of put", () -> days.put("Dune", 14));
    attempt("Map.of twice", () -> Map.of("Emma", 21, "Emma", 14));
    attempt("Map.of null", () -> Map.of("Emma", null));
    attempt("Map.of get null", () -> days.get(null));
    attempt("HashMap get null", () -> new HashMap<>(days).get(null));
    attempt("Set.copyOf twice", () -> Set.copyOf(List.of("Emma", "Emma")));
    System.out.println(Map.ofEntries(Map.entry("Dune", 14)));
  }

  static void attempt(String what, Runnable action) {
    try {
      action.run();
      System.out.println(what + ": ok");
    } catch (RuntimeException e) {
      System.out.println(what + ": " + e.getClass().getSimpleName());
    }
  }
}
