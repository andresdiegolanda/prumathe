import java.util.*;

public class Families {
  public static void main(String[] args) {
    Deque<String> row = new ArrayDeque<>(List.of("Emma", "Dune", "Faust"));
    System.out.println(row.getFirst() + " " + row.peekFirst() + " " + row.element() + " " + row.peek());
    System.out.println(row.removeFirst() + " " + row.pollLast() + " " + row);
    row.clear();
    System.out.println(row.peek() + " " + row.poll());
    attempt("element", row::element);
    attempt("remove", row::remove);
    attempt("pop", row::pop);
    attempt("add null", () -> row.add(null));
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
