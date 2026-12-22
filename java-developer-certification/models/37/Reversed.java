import java.util.*;

public class Reversed {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>(4);
    Collections.addAll(days, 21, 14, 7);
    var back = days.reversed();
    System.out.println(back.getFirst());
    back.addFirst(30);
    System.out.println(days);
  }
}
