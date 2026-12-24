import java.util.*;
public class Main {
  public static void main(String[] args) {
    var ints = new ArrayList<Integer>();
    var nums = new ArrayList<Number>();
    var objs = new ArrayList<Object>();
    ints.add(7);
    Main.<Object>copy(nums, ints);
    System.out.println("ok");
  }
  static <T> void copy(
      List<? super T> to,
      List<? extends T> from) {
    for (T x : from) to.add(x);
  }
}
