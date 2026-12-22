import java.util.*;

public class WhichEnd {
  public static void main(String[] args) {
    Deque<Integer> row = new ArrayDeque<>();
    row.add(1);
    row.push(2);
    row.offer(3);
    row.offerFirst(4);
    System.out.println(row);
    System.out.println(row.pop() + " " + row.poll() + " " + row.remove());
    System.out.println(row);
  }
}
