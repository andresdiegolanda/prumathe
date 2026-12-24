import java.util.*;
public class Main {
  public static void main(String[] args) {
    int n = List.of(1, 2, 3)
        .parallelStream()
        .reduce(/* here */);
    System.out.println(n);
  }
}
