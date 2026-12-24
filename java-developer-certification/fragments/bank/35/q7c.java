import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a = new ArrayList<>(
        List.of("a", "b", "c"));
    a.removeAll(List.of("a"));
    System.out.println(a);
  }
}
