import java.util.stream.*;
public class Total {
  public static void main(String[] args) {
    int total = Stream.of(310, 96, 474)
        .filter(n -> n > 100)
        .reduce(0, (a, b) -> a + b);
    System.out.println(total);
  }
}
