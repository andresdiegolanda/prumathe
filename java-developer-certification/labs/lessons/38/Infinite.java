import java.util.stream.*;

public class Infinite {
  public static void main(String[] args) {
    System.out.println(Stream.iterate(1, n -> n * 2).limit(5).toList());
    System.out.println(Stream.iterate(1, n -> n < 50, n -> n * 3).toList());
    System.out.println(Stream.generate(() -> "Emma").limit(2).toList());
    System.out.println(IntStream.iterate(10, n -> n - 3).takeWhile(n -> n > 0).sum());
    System.out.println(Stream.iterate(5, n -> n - 1).limit(3).sorted().toList());
  }
}
