import java.util.*;
public class WhileItWalks {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(21);
    days.add(14);
    days.add(7);
    for (Integer d : days)
      if (d > 20) days.remove(d);
  }
}
