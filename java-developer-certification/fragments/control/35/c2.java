import java.util.*;

public class Main {
  public static void main(String[] args) {
    List<String> a = new ArrayList<>();
    Collections.addAll(a, "a", "b", "c");
    var part = a.subList(0, 2);
    part.add("x");
    part.remove("a");
    System.out.println(a);
  }
}
