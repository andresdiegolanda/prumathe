import java.util.stream.*;
public class Early {
  public static void main(String[] args) {
    int n = Stream.iterate(1, x -> x * 3)
        .filter(x -> x > 5)
        .findFirst().get();
    System.out.println(n);
  }
}
