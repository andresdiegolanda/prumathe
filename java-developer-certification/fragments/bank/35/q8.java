import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a =
        new ArrayList<>(List.of(1, 2, 3));
    var it = a.iterator();
    it.next();
    it.remove();
    it.next();
    it.next();
    it.remove();
    System.out.println(a);
  }
}
