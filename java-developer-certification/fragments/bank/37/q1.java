import java.util.*;
public class Main {
  public static void main(String[] args) {
    Deque<Integer> d = new ArrayDeque<>();
    d.offer(1);
    d.push(2);
    d.addLast(3);
    System.out.print(d.peekLast() + " ");
    d.pop();
    d.poll();
    System.out.println(d);
  }
}
