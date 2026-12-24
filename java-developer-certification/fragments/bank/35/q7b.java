import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a = new ArrayList<>(
        List.of("a", "b", "c"));
    a.removeIf("a"::equals);
    System.out.println(a);
  }
}
