import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a = new ArrayList<>(
        List.of("a", "b", "c"));
    for (var s : a) a.remove("a");
    System.out.println(a);
  }
}
