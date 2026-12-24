import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new HashMap<>();
    System.out.print(m.put("a", 1) + " ");
    System.out.print(m.put("a", 2) + " ");
    Integer n = m.putIfAbsent("a", 3);
    System.out.println(n);
  }
}
