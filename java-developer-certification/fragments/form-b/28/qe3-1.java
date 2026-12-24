import java.util.*;
public class Main {
  public static void main(String[] args) {
    Comparator<Number> by = (x, y) ->
        x.intValue() - y.intValue();
    var ints = new ArrayList<Integer>();
    var objs = new ArrayList<Object>();
    ints.sort(by);
    objs.sort(by);
    Comparator<? super Integer> c = by;
    Comparator<Integer> d = by;
    c.compare(7, 14);
  }
}
