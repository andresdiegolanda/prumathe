import java.util.*;

public class OrderTree {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new TreeMap<>();
    m.put("Emma", 474);
    m.put("Dune", 412);
    m.put("Faust", 96);
    m.put("Dune", 310);
    System.out.println(m);
  }
}
