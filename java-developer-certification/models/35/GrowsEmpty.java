import java.util.*;

public class GrowsEmpty {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(21);
    days.add(14);
    days.add(1, 7);
    days.add(30);
    days.remove(0);
    System.out.println(days);
  }
}
