import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a =
        new ArrayList<>(List.of(5, 3, 1));
    a.remove(1);
    a.remove(Integer.valueOf(1));
    System.out.println(a);
  }
}
