import java.util.*;
import java.util.stream.*;

public class GroupPart {
  public static void main(String[] args) {
    List<String> names = List.of("Emma",
        "Faust", "Dune", "Odas");
    Map<Boolean, List<String>> by =
        names.stream().collect(
            Collectors.partitioningBy(
                t -> t.length() > 5));
    System.out.println(by);
  }
}
