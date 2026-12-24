import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a =
        new ArrayList<>(List.of(1, 2, 3));
    var back = a.reversed();
    back.add(9);
    a.add(4);
    System.out.println(back.getFirst()
        + " " + a.getFirst());
  }
}
