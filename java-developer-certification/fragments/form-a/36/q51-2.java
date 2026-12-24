import java.util.*;
public class Main {
  public static void main(String[] args) {
    var m = new TreeMap<String, Integer>(
        Map.of("a", 1, "b", 2, "c", 3));
    m.keySet().remove("b");
    m.entrySet().iterator().next()
        .setValue(10);
    System.out.println(m);
    m.keySet().add("d");
  }
}
