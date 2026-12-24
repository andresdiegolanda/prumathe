import java.util.*;
public class SameRow {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(21);
    days.add(14);
    var back = days.reversed();
    days.add(7);
    System.out.println(back);
  }
}
