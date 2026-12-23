import java.util.*;
public class OnlyAnObject {
  public static void main(String[] args) {
    List<? super Integer> to =
        new ArrayList<Number>();
    to.add(7);
    Integer n = to.get(0);
  }
}
