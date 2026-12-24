import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Stream.of(1, 2)
        .peek(n -> System.out.print(n))
        .forEachOrdered(n -> { });
    System.out.println();
  }
}
