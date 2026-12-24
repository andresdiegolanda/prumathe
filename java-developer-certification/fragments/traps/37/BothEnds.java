import java.util.*;
public class BothEnds {
  public static void main(String[] args) {
    Deque<String> row =
        new ArrayDeque<>();
    row.offer("Emma");
    row.push("Dune");
    System.out.println(row);
    System.out.println(row.pop());
  }
}
