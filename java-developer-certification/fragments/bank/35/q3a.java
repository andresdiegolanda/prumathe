import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<String> a =
        new ArrayList<>(Set.of("b"));
    List.copyOf(a).add("c");
    System.out.println("ok");
  }
}
