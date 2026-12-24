import java.util.*;
public class Main {
  public static void main(String[] args) {
    int n = List.of(1, 2, 3)
        .parallelStream()
        .reduce(1, (a, b) -> a * b);
    System.out.println(n);
  }
}
