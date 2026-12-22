import java.util.*;
import java.util.stream.*;

public class Lazy {
  public static void main(String[] args) {
    List<String> names = new ArrayList<>(List.of("Emma", "Dune"));
    Stream<String> s = names.stream().peek(t -> System.out.println("sees " + t)).map(String::toUpperCase);
    System.out.println("nothing yet");
    names.add("Faust");
    System.out.println(s.toList());
  }
}
