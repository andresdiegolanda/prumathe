import java.util.*;
public class Main {
  public static void main(String[] args) {
    var s = new LinkedHashSet<String>(
        List.of("a", "b", "c"));
    s.addFirst("c");
    System.out.println(s);
  }
}
