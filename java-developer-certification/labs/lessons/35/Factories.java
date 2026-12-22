import java.util.*;

public class Factories {
  public static void main(String[] args) {
    String[] names = {"Emma", "Dune"};
    attempt("asList set", () -> Arrays.asList(names).set(0, "Faust"));
    attempt("asList add", () -> Arrays.asList(names).add("Faust"));
    attempt("asList null", () -> Arrays.asList("Emma", null));
    attempt("List.of set", () -> List.of(names).set(0, "Faust"));
    attempt("List.of null", () -> List.of("Emma", null));
    attempt("copyOf add", () -> List.copyOf(Arrays.asList(names)).add("Faust"));
    attempt("new add", () -> new ArrayList<>(List.of(names)).add("Faust"));
    System.out.println(names[0]);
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
