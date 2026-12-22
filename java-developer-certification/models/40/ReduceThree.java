import java.util.*;

public class ReduceThree {
  public static void main(String[] args) {
    List<String> names =
        List.of("Emma", "Dune", "Faust");
    int total = names.stream()
        .reduce(0,
            (sum, t) -> sum + t.length(),
            (a, b) -> a + b);
    System.out.println(total);
  }
}
