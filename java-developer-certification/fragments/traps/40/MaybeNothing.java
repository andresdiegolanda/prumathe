import java.util.stream.*;
public class MaybeNothing {
  public static void main(String[] args) {
    int total = Stream.of(21, 14)
        .reduce((a, b) -> a + b);
  }
}
