import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var s = Stream.of(1, 2, 3)
        .peek(n -> System.out.print(n));
    System.out.print("a");
    s.map(n -> n * 2);
    System.out.println("b");
  }
}
