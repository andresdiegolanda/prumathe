import java.util.*;

public class Main {
  public static void main(String[] args) {
    Set<Integer> a = new HashSet<>();
    a.add(3);
    a.add(3);
    System.out.print(a.size());
    Set<Integer> b = Set.of(3, 4, 3);
    System.out.println(b.size());
  }
}
