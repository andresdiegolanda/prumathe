import java.util.*;

public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new TreeMap<>();
    m.put("b", 1);
    m.merge("a", 5, Integer::sum);
    m.merge("b", 2, Integer::sum);
    m.merge("a", 1, (x, y) -> null);
    System.out.println(m);
  }
}
