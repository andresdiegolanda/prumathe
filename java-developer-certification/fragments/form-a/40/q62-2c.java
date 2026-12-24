import java.util.*;
public class Main {
  public static void main(String[] args) {
    var names = List.of("Emma", "Faust");
    int n = names.stream()
        .reduce(0,
            (x, s) -> x + s.length(),
            Integer::sum);
    System.out.println(n);
  }
}
