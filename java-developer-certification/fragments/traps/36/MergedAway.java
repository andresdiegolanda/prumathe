import java.util.*;
public class MergedAway {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new HashMap<>();
    m.put("Dune", 310);
    m.merge("Dune", 1, (a, b) -> null);
    System.out.println(m);
  }
}
