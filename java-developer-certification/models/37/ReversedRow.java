import java.util.*;

public class ReversedRow {
  public static void main(String[] args) {
    var days = new ArrayDeque<Integer>();
    Collections.addAll(days, 21, 14, 7);
    var back = days.reversed();
    System.out.println(back.getFirst());
    back.addFirst(30);
    System.out.println(days);
  }
}
