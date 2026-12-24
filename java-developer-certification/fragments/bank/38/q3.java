import java.util.*;
public class Main {
  public static void main(String[] args) {
    var list = new ArrayList<String>();
    list.add("a");
    list.add("b");
    var s = list.stream();
    list.add("c");
    System.out.println(s.toList());
  }
}
