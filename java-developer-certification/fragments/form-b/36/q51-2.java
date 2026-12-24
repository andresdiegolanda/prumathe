import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<Integer, List<String>> m =
        new TreeMap<>();
    m.computeIfAbsent(4,
      k -> new ArrayList<>()).add("Dune");
    m.computeIfAbsent(4,
      k -> new ArrayList<>()).add("Emma");
    System.out.println(m);
    m.putIfAbsent(5, new ArrayList<>())
        .add("Faust");
    System.out.println(m);
  }
}
