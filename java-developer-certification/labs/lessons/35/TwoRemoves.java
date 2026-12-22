import java.util.*;

public class TwoRemoves {
  public static void main(String[] args) {
    List<Integer> days = new ArrayList<>(List.of(5, 6, 7, 1));
    System.out.println(days.remove(1) + " " + days);
    System.out.println(days.remove(Integer.valueOf(1)) + " " + days);
    System.out.println(days.remove(Integer.valueOf(9)) + " " + days);
    Collection<Integer> same = days;
    System.out.println(same.remove(5) + " " + same);
  }
}
