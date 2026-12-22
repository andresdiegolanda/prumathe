import java.util.*;

public class Main {
  public static void main(String[] args) {
    Deque<String> d = new ArrayDeque<>();
    d.push("a");
    d.add("b");
    d.push("c");
    d.offerLast("d");
    System.out.print(d.pop());
    System.out.print(d.pollLast());
    System.out.println(d.remove());
  }
}
