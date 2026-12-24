import java.util.*;
public class Main {
  public static void main(String[] args) {
    var names = List.of("Emma", "Faust");
    int n = names.stream()
        .mapToInt(s -> s.length())
        .reduce((x, y) -> x + y);
    System.out.println(n);
  }
}
