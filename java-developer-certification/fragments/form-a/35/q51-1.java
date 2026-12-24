import java.util.*;
public class Main {
  public static void main(String[] args) {
    int[] a = {7, 14, 21};
    Integer[] b = {7, 14, 21};
    var x = Arrays.asList(a);
    var y = Arrays.asList(b);
    System.out.print(x.size() + " ");
    System.out.println(y.size());
  }
}
