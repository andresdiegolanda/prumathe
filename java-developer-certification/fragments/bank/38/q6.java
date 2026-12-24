import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var list = Stream.of(5, 1, 4)
        .filter(n -> n > 2)
        .peek(n -> System.out.print(n))
        .map(n -> n * 10)
        .toList();
    System.out.println(" " + list);
  }
}
