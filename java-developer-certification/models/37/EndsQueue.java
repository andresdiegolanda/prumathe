import java.util.*;

public class EndsQueue {
  public static void main(String[] args) {
    Queue<String> q = new ArrayDeque<>();
    q.offer("Emma");
    q.offer("Dune");
    q.offer("Faust");
    String a = q.poll();
    String b = q.poll();
    System.out.println(a + " " + b);
  }
}
