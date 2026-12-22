import java.util.*;
import static java.util.Comparator.*;

public class Main {
  public static void main(String[] args) {
    var s = new TreeSet<String>(
        comparing(String::length));
    s.add("bb");
    s.add("a");
    s.add("cc");
    s.add("ddd");
    System.out.println(s);
  }
}
