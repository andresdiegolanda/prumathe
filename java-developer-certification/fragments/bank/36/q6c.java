import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new TreeMap<>();
    m.put("a", 1);
    m.computeIfPresent("b", (k, v) -> 2);
    System.out.println(m);
  }
}
