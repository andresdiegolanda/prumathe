import java.util.stream.*;
public class WhoGoesBy {
  public static void main(String[] args) {
    var list = Stream.of(96, 310)
        .peek(n -> System.out.println(n))
        .filter(n -> n > 100)
        .toList();
    System.out.println(list);
  }
}
