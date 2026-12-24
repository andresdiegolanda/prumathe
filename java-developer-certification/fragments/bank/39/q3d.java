import java.util.*;
public class Main {
  public static void main(String[] args) {
    int total = List.of(1, 2, 3).stream()
        .reduce((a, b) -> a + b + 0);
    System.out.println(total);
  }
}
