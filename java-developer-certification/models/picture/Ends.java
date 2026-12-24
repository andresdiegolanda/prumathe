import java.util.*;
public class Ends {
  public static void main(String[] args) {
    var row = new ArrayDeque<Integer>();
    row.push(21);
    row.push(14);
    int top = row.pop();
    row.offer(7);
    int next = row.poll();
    System.out.println(top + " " + next);
  }
}
