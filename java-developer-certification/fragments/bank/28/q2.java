import java.util.*;
public class Main {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    List<Integer> a = days;
    List<Number> b = days;
    List<? extends Number> c = days;
    ArrayList<Object> d = days;
    Collection<?> e = days;
  }
}
