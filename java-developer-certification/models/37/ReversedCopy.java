import java.util.*;

public class ReversedCopy {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>(4);
    Collections.addAll(days, 21, 14, 7);
    List<Integer> back =
        new ArrayList<>(days.reversed());
    System.out.println(back.getFirst());
    back.addFirst(30);
    System.out.println(days);
  }
}
