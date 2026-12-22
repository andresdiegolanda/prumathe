import java.util.stream.*;

public class Main {
  public static void main(String[] args) {
    System.out.println(
        Stream.of(2, 4, 5, 6)
            .takeWhile(n -> n % 2 == 0)
            .map(n -> n * 10)
            .toList());
  }
}
