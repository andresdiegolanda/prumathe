import java.util.*;
public class Main {
  public static void main(String[] args) {
    var list = List.of(1, 2, 3)
        .parallelStream()
        .map(n -> n * 2)
        .toList();
    System.out.println(list);
  }
}
