import java.util.*;
public class Main {
  public static void main(String[] args) {
    var big = List.of(96, 88).stream()
        .filter(n -> n > 100).toList();
    boolean a = big.stream()
        .anyMatch(n -> n > 50);
    boolean b = big.stream()
        .allMatch(n -> n > 500);
    boolean c = big.stream()
        .noneMatch(n -> n > 50);
    System.out.println(
        a + " " + b + " " + c);
  }
}
