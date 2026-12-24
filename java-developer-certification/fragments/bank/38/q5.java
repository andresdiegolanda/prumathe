import java.util.*;
public class Main {
  public static void main(String[] args) {
    var list = List.of(1, 2);
    int a = list.stream()
        .map(n -> n * 2).toList().size();
    int b = list.stream()
        .findFirst().get();
    System.out.println(a + " " + b);
  }
}
