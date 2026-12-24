import java.util.*;
public class Main {
  public static void main(String[] args) {
    int n = List.of(9, 4, 7, 1)
        .parallelStream()
        .filter(x -> x < 9)
        .findFirst().get();
    System.out.println(n);
  }
}
