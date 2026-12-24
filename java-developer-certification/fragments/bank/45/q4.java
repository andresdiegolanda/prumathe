import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> none = List.of();
    int a = none.parallelStream()
        .reduce(0, Integer::sum);
    int b = none.parallelStream()
        .reduce(1, (x, y) -> x * y);
    System.out.println(a + " " + b);
  }
}
