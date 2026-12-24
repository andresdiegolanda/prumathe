import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new HashMap<>();
    m.put("a", null);
    Integer n = m.getOrDefault("a", 7);
    System.out.print(n + " ");
    System.out.print(m.get("b") + " ");
    System.out.println(
        m.containsKey("a"));
  }
}
