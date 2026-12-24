import java.util.*;
public class Main {
  public static void main(String[] args) {
    Deque<String> d = new ArrayDeque<>();
    d.add("a");
    d.add("b");
    d.addAll(List.of("c"));
    System.out.println(d);
  }
}
