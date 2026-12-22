import java.util.*;

public class ShortAny {
  public static void main(String[] args) {
    boolean any =
        List.of(96, 310, 474).stream()
            .map(n -> n / 100)
            .anyMatch(n -> n == 3);
    System.out.println(any);
  }
}
