import java.util.*;
import static java.util.Comparator.*;
public class Main {
  public static void main(String[] args) {
    var list = new ArrayList<String>(
        List.of("cc", "a", "bb"));
    list.sort(
      comparing(String::length,
        reverseOrder())
        .thenComparing(reverseOrder()));
    System.out.println(list);
  }
}
