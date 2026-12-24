import java.util.*;
import java.util.stream.*;
public class Main {
  public static void main(String[] args) {
    Map<String, List<Integer>> m =
        Stream.of("a", "bb").collect(
            Collectors.groupingBy(
                s -> s.length()));
    System.out.println("ok");
  }
}
