import java.util.*;

public class Safely {
  public static void main(String[] args) {
    List<Integer> days = new ArrayList<>(List.of(21, 14, 7, 30));
    Iterator<Integer> it = days.iterator();
    while (it.hasNext()) {
      if (it.next() == 21) it.remove();
    }
    System.out.println(days);
    days.removeIf(d -> d > 10);
    System.out.println(days);
    days.replaceAll(d -> d * 2);
    System.out.println(days);
  }
}
