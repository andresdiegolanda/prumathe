import java.util.*;

public class OrderLinked {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new LinkedHashMap<>();
    m.put("Emma", 474);
    m.put("Dune", 412);
    m.put("Faust", 96);
    m.put("Dune", 310);
    System.out.println(m);
  }
}
