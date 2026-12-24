import java.util.*;
public class Main {
  public static void main(String[] args) {
    var a = new ArrayList<Integer>();
    a.add(2);
    a.add(1);
    var b = a.stream().sorted().toList();
    a.add(0);
    System.out.println(a + " " + b);
  }
}
