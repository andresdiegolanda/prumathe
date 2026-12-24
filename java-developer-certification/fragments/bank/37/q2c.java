import java.util.*;
public class Main {
  public static void main(String[] args) {
    Deque<String> d = new ArrayDeque<>();
    d.add("a");
    d.add("b");
    d.offer("c");
    System.out.println(d);
  }
}
