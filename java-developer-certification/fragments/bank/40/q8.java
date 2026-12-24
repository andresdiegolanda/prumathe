import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    int a = Stream.<Integer>empty()
        .reduce(1, (x, y) -> x * y);
    int b = Stream.of(5)
        .reduce((x, y) -> x * y).get();
    System.out.println(a + " " + b);
  }
}
