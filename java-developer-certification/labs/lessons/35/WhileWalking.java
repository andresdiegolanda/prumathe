import java.util.*;

public class WhileWalking {
  public static void main(String[] args) {
    List<Integer> days = new ArrayList<>(List.of(21, 14, 7, 30));
    for (Integer d : days) {
      System.out.println(d);
      if (d == 21) days.remove(d);
    }
  }
}
