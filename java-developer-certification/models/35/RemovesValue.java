import java.util.*;

public class RemovesValue {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(1);
    days.add(3);
    days.add(2);
    days.remove(Integer.valueOf(1));
    days.remove(Integer.valueOf(9));
    System.out.println(days);
  }
}
