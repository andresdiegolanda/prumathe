import java.util.*;

public class RemovesOut {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(1);
    days.add(3);
    days.add(2);
    days.remove(3);
    System.out.println(days);
  }
}
