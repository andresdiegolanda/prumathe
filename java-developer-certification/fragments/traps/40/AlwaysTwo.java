import java.util.stream.*;
public class AlwaysTwo {
  public static void main(String[] args) {
    var m = Stream.of(96, 88).collect(
        Collectors.partitioningBy(
            n -> n > 100));
    System.out.println(m.get(true));
  }
}
