import java.util.stream.*;
public class SameKeyTwice {
  public static void main(String[] args) {
    var m = Stream.of("Emma", "Dune")
        .collect(Collectors.toMap(
            t -> t.length(), t -> t));
  }
}
