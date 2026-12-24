import java.util.*;
public class Main {
  public static void main(String[] args) {
    int n = List.of(1, 2, 3)
        .parallelStream()
        .reduce(0, Integer::sum);
    System.out.println(n);
  }
}
