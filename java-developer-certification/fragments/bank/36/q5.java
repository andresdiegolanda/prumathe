import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new TreeMap<>();
    m.put("a", 1);
    m.merge("a", 4, (x, y) -> null);
    m.merge("a", 5, Integer::sum);
    System.out.println(m);
  }
}
