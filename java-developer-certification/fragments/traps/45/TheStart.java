import java.util.*;
public class TheStart {
  public static void main(String[] args) {
    var list = List.of(3, 4);
    int sum = list.parallelStream()
        .reduce(0, Integer::sum);
    System.out.println(sum);
  }
}
