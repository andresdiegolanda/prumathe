import java.util.stream.*;

public class Main {
  public static void main(String[] args) {
    Stream.of("a", "b", "c")
        .peek(s -> System.out.print(s))
        .filter(s -> !s.equals("b"))
        .map(s -> s.toUpperCase())
        .forEach(System.out::print);
    System.out.println();
  }
}
