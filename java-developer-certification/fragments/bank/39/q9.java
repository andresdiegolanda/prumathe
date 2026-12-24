import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var a = Stream.of(1, 5, 2, 6)
        .takeWhile(n -> n < 4).toList();
    var b = Stream.of(1, 5, 2, 6)
        .dropWhile(n -> n < 4).toList();
    System.out.println(a + " " + b);
  }
}
