import java.util.*;
public class Main {
  public static void main(String[] args) {
    Set<Object> s = new TreeSet<>();
    s.add("a");
    System.out.print(s.size() + " ");
    s.add(1);
    System.out.println(s.size());
  }
}
