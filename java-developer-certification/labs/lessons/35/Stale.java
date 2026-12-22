import java.util.*;

public class Stale {
  public static void main(String[] args) {
    List<String> names = new ArrayList<>(List.of("Emma", "Dune", "Faust"));
    List<String> part = names.subList(0, 2);
    names.add("Odas");
    System.out.println(names);
    System.out.println(part);
  }
}
