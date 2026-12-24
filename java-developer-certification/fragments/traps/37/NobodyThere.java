import java.util.*;
public class NobodyThere {
  public static void main(String[] args) {
    Queue<String> row =
        new ArrayDeque<>();
    System.out.println(row.poll());
    System.out.println(row.remove());
  }
}
