import java.util.stream.*;

public class Main {
  public static void main(String[] args) {
    var map = Stream.of("a", "bb", "c")
        .collect(Collectors.toMap(
            s -> s.length(), s -> s));
    System.out.println(map);
  }
}
