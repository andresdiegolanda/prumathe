import java.util.*;
public class Main {
  public static void main(String[] args) {
    Map<String, Integer> m =
        new HashMap<>();
    m.put("Dune", 412);
    var name = Optional.of("Emma");
    var n = name.map(m::get);
    System.out.print(n.isPresent() + " ");
    System.out.println(n.orElse(0));
  }
}
