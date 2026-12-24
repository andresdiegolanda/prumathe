import java.util.*;
public class Main {
  public static void main(String[] args) {
    int total = List.of(1, 2, 3).stream()
        .reduce(0, (a, b) -> a + b);
    System.out.println(total);
  }
}
