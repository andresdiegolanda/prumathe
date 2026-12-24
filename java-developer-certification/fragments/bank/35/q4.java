import java.util.*;
public class Main {
  public static void main(String[] args) {
    var a = new ArrayList<Integer>();
    a.add(1);
    a.add(2);
    var b = List.copyOf(a);
    var c =
        Collections.unmodifiableList(a);
    a.add(3);
    System.out.print(b.size() + " ");
    System.out.println(c.size());
  }
}
