import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var m = Stream.of(1, 3).collect(
        Collectors.partitioningBy(
            n -> n > 5,
            Collectors.averagingInt(
                n -> n)));
    System.out.println(m.get(true));
  }
}
