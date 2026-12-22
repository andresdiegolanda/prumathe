import java.util.*;

public class Main {
  public static void main(String[] args) {
    List<Integer> a = new ArrayList<>();
    a.add(2);
    a.add(1);
    a.add(0);
    a.remove(2);
    a.remove(Integer.valueOf(2));
    a.add(0, 9);
    System.out.println(a);
  }
}
