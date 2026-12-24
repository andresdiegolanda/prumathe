import java.util.*;
public class WhoeverComesFirst {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new HashMap<>();
    m.put("Emma", 474);
    m.put("Dune", 412);
    System.out.println(m);
    System.out.println(
        new TreeMap<>(m));
  }
}
