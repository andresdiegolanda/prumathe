import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    var none = new int[0];
    int a = IntStream.of(none).sum();
    double b = IntStream.of(none)
        .average().orElse(-1);
    System.out.println(a + " " + b);
  }
}
