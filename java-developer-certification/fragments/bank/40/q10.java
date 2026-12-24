import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var m = Stream.of(1, 2, 3).collect(
        Collectors.toMap(
            n -> n % 2, n -> n));
    System.out.println(m);
  }
}
