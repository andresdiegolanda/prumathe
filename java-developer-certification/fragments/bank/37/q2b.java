import java.util.*;
public class Main {
  public static void main(String[] args) {
    Deque<String> d = new ArrayDeque<>();
    d.add("a");
    d.add("b");
    d.push("c");
    System.out.println(d);
  }
}
