import java.util.*;
public class Main {
  public static void main(String[] args) {
    var s = new TreeSet<String>(
        String.CASE_INSENSITIVE_ORDER);
    s.add("b");
    s.add("B");
    s.add("a");
    System.out.print(s.size() + " ");
    System.out.println(s.contains("A"));
  }
}
