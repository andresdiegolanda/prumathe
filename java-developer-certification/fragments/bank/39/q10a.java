import java.util.*;
public class Main {
  public static void main(String[] args) {
    var all = List.of(List.of("a", "b"));
    List<String> list = all.stream()
        .map(x -> x.get(0))
        .toList();
    System.out.println("ok");
  }
}
