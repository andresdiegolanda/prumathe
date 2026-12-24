import java.util.*;
public class TheSharedList {
  public static void main(String[] args) {
    var out = Collections
        .synchronizedList(
            new ArrayList<Integer>());
    List.of(7, 14, 21).parallelStream()
        .forEach(out::add);
    System.out.println(out.size());
  }
}
