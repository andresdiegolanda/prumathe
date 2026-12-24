import java.util.stream.*;
public class StillADouble {
  public static void main(String[] args) {
    var days = Stream.of(21, 14, 7)
        .collect(
            Collectors.averagingInt(
                n -> n));
    System.out.println(days);
  }
}
