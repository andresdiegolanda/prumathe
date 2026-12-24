import java.util.*;
public class SameSize {
  public static void main(String[] args) {
    var list = Arrays.asList(21, 14);
    list.set(0, 7);
    System.out.println(list);
    list.add(30);
  }
}
