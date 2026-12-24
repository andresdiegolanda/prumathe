import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Integer> a =
        new ArrayList<>(List.of(1, 2, 3));
    Object[] x = a.toArray();
    x[0] = 9;
    a.add(4);
    System.out.print(a.get(0) + " ");
    System.out.println(x.length);
  }
}
