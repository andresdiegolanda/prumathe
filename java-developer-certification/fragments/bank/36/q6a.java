import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new TreeMap<>();
    m.put("a", 1);
    m.merge("b", 2, (x, y) -> null);
    System.out.println(m);
  }
}
