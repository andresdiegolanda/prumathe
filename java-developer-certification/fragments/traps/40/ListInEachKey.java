import java.util.stream.*;
public class ListInEachKey {
  public static void main(String[] args) {
    var m = Stream.of("Emma", "Dune")
        .collect(Collectors.groupingBy(
            t -> t.length()));
    String title = m.get(4);
  }
}
