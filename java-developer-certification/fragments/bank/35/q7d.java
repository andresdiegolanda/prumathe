import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a = new ArrayList<>(
        List.of("a", "b", "c"));
    a.stream().filter(s -> s != "a");
    System.out.println(a);
  }
}
