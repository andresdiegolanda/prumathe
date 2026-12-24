import java.util.*;
public class Main {
  public static void main(String[] args) {
    Set<String> s = new TreeSet<>();
    System.out.print(s.add("b") + " ");
    System.out.print(s.add("b") + " ");
    System.out.println(s.remove("a"));
  }
}
