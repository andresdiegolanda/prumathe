import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a =
        new ArrayList<>(List.of(9, 3, 7));
    a.remove((Object) 3);
    System.out.println(a);
  }
}
