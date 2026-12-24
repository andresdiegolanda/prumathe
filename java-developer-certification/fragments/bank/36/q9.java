import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new LinkedHashMap<>();
    m.put("b", 1);
    m.put("a", 2);
    m.put("b", 3);
    System.out.println(m);
  }
}
