import java.util.*;
public class Main {
  public static void main(String[] args) {
    Queue<String> q = new ArrayDeque<>();
    q.offer("a");
    System.out.print(q.poll() + " ");
    System.out.print(q.peek() + " ");
    q.offer(null);
    System.out.println(q.size());
  }
}
