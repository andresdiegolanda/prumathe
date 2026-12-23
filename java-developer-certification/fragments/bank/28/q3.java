import java.util.*;
public class Main {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    List<? extends Number> from = days;
    from.add(null);
    from.add(7);
    Number n = from.get(0);
    from.add(n);
    from.clear();
  }
}
