import java.util.*;

public class Views {
  public static void main(String[] args) {
    List<String> names = new ArrayList<>(List.of("Emma", "Dune", "Faust", "Odas"));
    List<String> read = Collections.unmodifiableList(names);
    List<String> copy = List.copyOf(names);
    names.subList(1, 3).clear();
    System.out.println(names);
    System.out.println(read);
    System.out.println(copy);
  }
}
