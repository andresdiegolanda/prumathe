import java.util.stream.*;

public class Main {
  public static void main(String[] args) {
    var map = Stream.of(3, 4, 5).collect(
        Collectors.partitioningBy(
            n -> n > 9,
            Collectors.counting()));
    System.out.println(map);
  }
}
